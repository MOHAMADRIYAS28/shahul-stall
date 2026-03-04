import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";

type CreateOrderBody = {
  productId?: string;
  kilograms?: number;
  address?: {
    fullName?: string;
    phone?: string;
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
};

type CatalogItem = {
  name: string;
  unitPrice: number;
};

const PRODUCT_CATALOG: Record<string, CatalogItem> = {
  "goat-meat": { name: "Premium Goat Meat (Mutton)", unitPrice: 800 },
  beef: { name: "Fresh Beef", unitPrice: 450 },
  "farm-milk": { name: "Farm Fresh Cow Milk", unitPrice: 70 },
};

const roundTwo = (value: number) => Math.round(value * 100) / 100;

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

  if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRoleKey) {
    return jsonResponse({ error: "Server environment variables are missing." }, 500);
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return jsonResponse({ error: "Missing authorization header." }, 401);
  }

  let body: CreateOrderBody;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body." }, 400);
  }

  const productId = body.productId?.trim();
  const kilograms = Number(body.kilograms);
  const address = body.address;

  if (!productId || !PRODUCT_CATALOG[productId]) {
    return jsonResponse({ error: "Invalid product." }, 400);
  }

  if (!Number.isFinite(kilograms) || kilograms <= 0 || kilograms > 100) {
    return jsonResponse({ error: "Invalid kilograms value." }, 400);
  }

  if (!address) {
    return jsonResponse({ error: "Address is required for cash on delivery." }, 400);
  }

  const fullName = address.fullName?.trim() ?? "";
  const phone = address.phone?.trim() ?? "";
  const line1 = address.line1?.trim() ?? "";
  const line2 = address.line2?.trim() ?? "";
  const city = address.city?.trim() ?? "";
  const state = address.state?.trim() ?? "";
  const postalCode = address.postalCode?.trim() ?? "";
  const country = address.country?.trim() || "India";

  if (!fullName || !phone || !line1 || !city || !state || !postalCode || !country) {
    return jsonResponse({ error: "All required address fields must be provided for COD." }, 400);
  }

  const supabaseUserClient = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: authHeader,
      },
    },
  });

  const { data: userData, error: userError } = await supabaseUserClient.auth.getUser();
  if (userError || !userData.user) {
    return jsonResponse({ error: "Unauthorized user." }, 401);
  }

  const userId = userData.user.id;
  const product = PRODUCT_CATALOG[productId];
  const totalAmount = roundTwo(product.unitPrice * kilograms);

  const adminClient = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false },
  });

  const { data: createdAddress, error: addressError } = await adminClient
    .from("addresses")
    .insert({
      user_id: userId,
      full_name: fullName,
      phone,
      line1,
      line2: line2 || null,
      city,
      state,
      postal_code: postalCode,
      country,
      is_default: false,
    })
    .select("id")
    .single();

  if (addressError || !createdAddress) {
    return jsonResponse({ error: "Failed to save delivery address." }, 500);
  }

  const { data: createdOrder, error: orderError } = await adminClient
    .from("orders")
    .insert({
      user_id: userId,
      address_id: createdAddress.id,
      total_amount: totalAmount,
      status: "pending",
      payment_status: "unpaid",
      payment_provider: "cod",
      notes: `product=${product.name};kg=${kilograms};payment=cod`,
    })
    .select("id")
    .single();

  if (orderError || !createdOrder) {
    await adminClient.from("addresses").delete().eq("id", createdAddress.id);
    return jsonResponse({ error: "Failed to create internal order." }, 500);
  }

  const { error: itemError } = await adminClient.from("order_items").insert({
    order_id: createdOrder.id,
    product_id: null,
    product_name: product.name,
    unit_price: product.unitPrice,
    quantity: kilograms,
    line_total: totalAmount,
  });

  if (itemError) {
    await adminClient.from("orders").delete().eq("id", createdOrder.id);
    await adminClient.from("addresses").delete().eq("id", createdAddress.id);
    return jsonResponse({ error: "Failed to create order item." }, 500);
  }

  return jsonResponse({
    success: true,
    internalOrderId: createdOrder.id,
    paymentMethod: "cod",
    totalAmount,
    productName: product.name,
    kilograms,
  });
});
