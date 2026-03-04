import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";

type VerifyBody = {
  internalOrderId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
};

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

const computeHmacSHA256 = async (message: string, secret: string) => {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return toHex(signature);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const razorpayKeyId = Deno.env.get("RAZORPAY_KEY_ID");
  const razorpayKeySecret = Deno.env.get("RAZORPAY_KEY_SECRET");

  if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRoleKey || !razorpayKeyId || !razorpayKeySecret) {
    return jsonResponse({ error: "Server environment variables are missing." }, 500);
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return jsonResponse({ error: "Missing authorization header." }, 401);
  }

  let body: VerifyBody;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body." }, 400);
  }

  const internalOrderId = body.internalOrderId?.trim();
  const razorpayOrderId = body.razorpayOrderId?.trim();
  const razorpayPaymentId = body.razorpayPaymentId?.trim();
  const razorpaySignature = body.razorpaySignature?.trim();

  if (!internalOrderId || !razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return jsonResponse({ error: "Missing required payment verification fields." }, 400);
  }

  const supabaseUserClient = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: { Authorization: authHeader },
    },
  });

  const { data: userData, error: userError } = await supabaseUserClient.auth.getUser();
  if (userError || !userData.user) {
    return jsonResponse({ error: "Unauthorized user." }, 401);
  }

  const userId = userData.user.id;

  const adminClient = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false },
  });

  const { data: order, error: orderError } = await adminClient
    .from("orders")
    .select("id, user_id, payment_order_id, total_amount, payment_status")
    .eq("id", internalOrderId)
    .eq("user_id", userId)
    .single();

  if (orderError || !order) {
    return jsonResponse({ error: "Order not found." }, 404);
  }

  if (order.payment_status === "paid") {
    return jsonResponse({ success: true, message: "Order already marked as paid." });
  }

  if (!order.payment_order_id || order.payment_order_id !== razorpayOrderId) {
    await adminClient
      .from("orders")
      .update({ payment_status: "failed" })
      .eq("id", internalOrderId)
      .eq("user_id", userId);

    return jsonResponse({ error: "Payment order mismatch." }, 400);
  }

  const expectedSignature = await computeHmacSHA256(`${razorpayOrderId}|${razorpayPaymentId}`, razorpayKeySecret);

  if (expectedSignature !== razorpaySignature) {
    await adminClient
      .from("orders")
      .update({ payment_status: "failed" })
      .eq("id", internalOrderId)
      .eq("user_id", userId);

    return jsonResponse({ error: "Invalid payment signature." }, 400);
  }

  const paymentInfoResponse = await fetch(`https://api.razorpay.com/v1/payments/${razorpayPaymentId}`, {
    headers: {
      Authorization: `Basic ${btoa(`${razorpayKeyId}:${razorpayKeySecret}`)}`,
    },
  });

  if (!paymentInfoResponse.ok) {
    return jsonResponse({ error: "Unable to fetch payment details from provider." }, 502);
  }

  const paymentInfo = await paymentInfoResponse.json();
  const providerStatus = paymentInfo.status as string | undefined;
  const providerAmount = Number(paymentInfo.amount ?? 0);
  const expectedAmount = Math.round(Number(order.total_amount) * 100);

  if (!["authorized", "captured"].includes(providerStatus ?? "")) {
    await adminClient
      .from("orders")
      .update({ payment_status: "failed" })
      .eq("id", internalOrderId)
      .eq("user_id", userId);
    return jsonResponse({ error: "Payment not completed at provider." }, 400);
  }

  if (providerAmount !== expectedAmount) {
    await adminClient
      .from("orders")
      .update({ payment_status: "failed" })
      .eq("id", internalOrderId)
      .eq("user_id", userId);
    return jsonResponse({ error: "Paid amount mismatch." }, 400);
  }

  const { error: updateError } = await adminClient
    .from("orders")
    .update({
      payment_status: "paid",
      status: "confirmed",
      payment_id: razorpayPaymentId,
      payment_signature: razorpaySignature,
    })
    .eq("id", internalOrderId)
    .eq("user_id", userId);

  if (updateError) {
    return jsonResponse({ error: "Failed to update order payment status." }, 500);
  }

  return jsonResponse({
    success: true,
    internalOrderId,
    razorpayPaymentId,
    status: "paid",
  });
});
