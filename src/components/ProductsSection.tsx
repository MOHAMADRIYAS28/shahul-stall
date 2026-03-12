import { useMemo, useState } from "react";
import sheepImg from "@/assets/sheep.jpg";
import cowImg from "@/assets/cow.jpg";
import farmImg from "@/assets/farm.jpg";
import gheeImg from "@/assets/ghee.jpg";
import milkImg from "@/assets/milk.jpg";
import picklesImg from "@/assets/pickles.jpg";
import { CreditCard, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { WHATSAPP_ORDER_E164 } from "@/components/CallNowLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { openWhatsAppWithMessage } from "@/lib/whatsapp";

type Product = {
  id: string;
  name: string;
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  pricePerKg: number;
  unit: string;
  quantityLabel: string;
  minQuantity: number;
  quantityStep: number;
  desc: string;
  bulk: boolean;
  varieties?: Array<{
    id: string;
    name: string;
    price: number;
    unit: string;
  }>;
};

type RazorpayResponse = {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  handler: (response: RazorpayResponse) => void;
  order_id: string;
  prefill?: {
    email?: string;
  };
  theme?: {
    color: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
};

type CodAddressForm = {
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

type EdgeFunctionError = {
  message?: string;
  context?: Response;
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
    };
  }
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

const getFunctionAuthHeaders = async () => {
  const { data } = await supabase.auth.getSession();
  const accessToken = data.session?.access_token;
  if (!accessToken) return null;
  return { Authorization: `Bearer ${accessToken}` };
};

const loadRazorpayScript = async () => {
  if (window.Razorpay) return true;

  return new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const getStartingPrice = (product: Product) => {
  if (!product.varieties?.length) return product.pricePerKg;
  return Math.min(...product.varieties.map((variant) => variant.price));
};

const getStartingUnit = (product: Product) => product.varieties?.[0]?.unit ?? product.unit;

const toVariantId = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const createDefaultCodAddress = (): CodAddressForm => ({
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
});

const parseEdgeFunctionError = async (error: EdgeFunctionError | null | undefined, fallback: string) => {
  if (!error) return fallback;
  const response = error.context;

  if (response && typeof response.clone === "function") {
    try {
      const text = await response.clone().text();
      if (text) {
        try {
          const data = JSON.parse(text);
          const specific =
            (typeof data?.error === "string" && data.error.trim()) ||
            (typeof data?.message === "string" && data.message.trim());
          if (specific) {
            return specific;
          }
        } catch {
          if (text.trim()) {
            return text;
          }
        }
      }
    } catch {
      // Ignore parsing errors and fall through to default messaging.
    }
  }

  return error.message?.trim() || fallback;
};

const ProductsSection = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { addItem } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState("");
  const [kilograms, setKilograms] = useState("1");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");
  const [dialogMode, setDialogMode] = useState<"checkout" | "cart">("checkout");
  const [codAddress, setCodAddress] = useState<CodAddressForm>(createDefaultCodAddress);

  const products: Product[] = [
    {
      id: "goat-meat",
      name: t.products.goatName,
      image: sheepImg,
      imageAlt: t.gallery.altSheep,
      pricePerKg: 800,
      unit: t.products.perKg,
      quantityLabel: t.products.quantityKg,
      minQuantity: 0.5,
      quantityStep: 0.5,
      desc: t.products.goatDesc,
      bulk: true,
    },
    {
      id: "beef",
      name: t.products.beefName,
      image: cowImg,
      imageAlt: t.gallery.altCow,
      pricePerKg: 450,
      unit: t.products.perKg,
      quantityLabel: t.products.quantityKg,
      minQuantity: 0.5,
      quantityStep: 0.5,
      desc: t.products.beefDesc,
      bulk: true,
    },
    {
      id: "farm-milk",
      name: t.products.milkName,
      image: milkImg,
      imageAlt: t.products.milkName,
      pricePerKg: 70,
      unit: t.products.perLiter,
      quantityLabel: t.products.quantityLiter,
      minQuantity: 1,
      quantityStep: 1,
      desc: t.products.milkDesc,
      bulk: true,
    },
    {
      id: "ghee",
      name: t.products.gheeName ?? "Pure Cow Ghee",
      image: gheeImg,
      imageAlt: t.products.gheeName ?? "Pure Cow Ghee",
      pricePerKg: 1600,
      unit: t.products.perKg,
      quantityLabel: t.products.quantityKg,
      minQuantity: 1,
      quantityStep: 1,
      desc:
        t.products.gheeDesc ??
        "Traditional farm-made cow ghee with rich aroma and premium quality. Ideal for cooking, sweets, and daily use.",
      bulk: true,
    },
    {
      id: "pickles",
      name: t.products.picklesName ?? "Homemade Pickles",
      image: picklesImg,
      imageAlt: t.products.picklesName ?? "Homemade Pickles",
      pricePerKg: 0,
      unit: "",
      quantityLabel: t.products.quantityKg,
      minQuantity: 1,
      quantityStep: 1,
      desc:
        t.products.picklesDesc ??
        "Traditional pickles prepared in different meat and fruit varieties. Order with online payment or cash on delivery.",
      bulk: false,
      varieties: (t.products.picklesVarieties ?? [
        { name: "Mutton", price: 480, unit: t.products.perKg },
        { name: "Chicken", price: 360, unit: t.products.perKg },
        { name: "Beef", price: 340, unit: t.products.perKg },
        { name: "Mango", price: 220, unit: t.products.perKg },
        { name: "Gooseberry", price: 240, unit: t.products.perKg },
        { name: "Lemon", price: 200, unit: t.products.perKg },
        { name: "Citron", price: 230, unit: t.products.perKg },
        { name: "Garlic", price: 260, unit: t.products.perKg },
      ]).map((variant) => ({
        id: toVariantId(variant.name),
        ...variant,
      })),
    },
    {
      id: "powders",
      name: t.products.powdersName ?? "Homemade Powders",
      image: farmImg,
      imageAlt: t.products.powdersName ?? "Homemade Powders",
      pricePerKg: 0,
      unit: "",
      quantityLabel: t.products.quantityKg,
      minQuantity: 1,
      quantityStep: 1,
      desc:
        t.products.powdersDesc ??
        "Freshly prepared spice powders for daily cooking. Order with online payment or cash on delivery.",
      bulk: false,
      varieties: (t.products.powdersVarieties ?? [
        { name: "Sambar Powder", price: 180, unit: t.products.perKg },
        { name: "Idly Powder", price: 210, unit: t.products.perKg },
        { name: "Rasam Powder", price: 170, unit: t.products.perKg },
      ]).map((variant) => ({
        id: toVariantId(variant.name),
        ...variant,
      })),
    },
  ];

  const selectedVariant = useMemo(() => {
    if (!selectedProduct?.varieties?.length) return null;
    return (
      selectedProduct.varieties.find((variant) => variant.id === selectedVariantId) ??
      selectedProduct.varieties[0]
    );
  }, [selectedProduct, selectedVariantId]);

  const selectedUnitPrice = selectedVariant?.price ?? selectedProduct?.pricePerKg ?? 0;
  const selectedUnit = selectedVariant?.unit ?? selectedProduct?.unit ?? "";
  const kgValue = useMemo(() => {
    const parsed = Number(kilograms);
    return Number.isFinite(parsed) ? parsed : 0;
  }, [kilograms]);

  const totalAmount = useMemo(() => {
    if (!selectedProduct || kgValue <= 0) return 0;
    return Math.round(selectedUnitPrice * kgValue * 100) / 100;
  }, [selectedProduct, kgValue, selectedUnitPrice]);

  const resetDialogState = () => {
    setSelectedProduct(null);
    setSelectedVariantId("");
    setKilograms("1");
    setPaymentMethod("online");
    setCodAddress(createDefaultCodAddress());
    setDialogMode("checkout");
  };

  const openOrderDialog = (product: Product, mode: "checkout" | "cart" = "checkout") => {
    setSelectedProduct(product);
    setSelectedVariantId(product.varieties?.[0]?.id ?? "");
    setKilograms("1");
    setPaymentMethod("online");
    setCodAddress(createDefaultCodAddress());
    setDialogMode(mode);
  };

  const closeOrderDialog = (open: boolean) => {
    if (!open && !isPaying) {
      resetDialogState();
    }
  };

  const validateCodAddress = () => {
    const requiredFields: Array<[keyof CodAddressForm, string]> = [
      ["fullName", t.products.fullName],
      ["phone", t.products.phoneNumber],
      ["line1", t.products.line1],
      ["city", t.products.city],
      ["state", t.products.state],
      ["postalCode", t.products.postalCode],
      ["country", t.products.country],
    ];

    for (const [key, label] of requiredFields) {
      if (!codAddress[key].trim()) {
        toast.error(t.products.toastAddressRequired.replace("{field}", label));
        return false;
      }
    }

    return true;
  };

  const buildCodWhatsAppMessage = (input: {
    orderId: string;
    productName: string;
    kilograms: number;
    totalAmount: number;
    address: CodAddressForm;
  }) => {
    const { orderId, productName, kilograms, totalAmount, address } = input;
    const lines = [
      t.products.whatsappNewCodOrder,
      `${t.products.whatsappOrderId}: ${orderId}`,
      `${t.products.whatsappProduct}: ${productName}`,
      `${t.products.whatsappQuantity}: ${kilograms}`,
      `${t.products.whatsappTotal}: ${formatINR(totalAmount)}`,
      `${t.products.whatsappCustomer}: ${address.fullName}`,
      `${t.products.whatsappPhone}: ${address.phone}`,
      `${t.products.whatsappAddress}: ${address.line1}${address.line2 ? `, ${address.line2}` : ""}, ${address.city}, ${address.state} - ${address.postalCode}, ${address.country}`,
    ];
    return lines.join("\n");
  };

  const createCashOnDeliveryOrder = async () => {
    if (!selectedProduct) return;

    const normalizedAddress = {
      fullName: codAddress.fullName.trim(),
      phone: codAddress.phone.trim(),
      line1: codAddress.line1.trim(),
      line2: codAddress.line2.trim(),
      city: codAddress.city.trim(),
      state: codAddress.state.trim(),
      postalCode: codAddress.postalCode.trim(),
      country: codAddress.country.trim() || "India",
    };

    const productLabel =
      selectedVariant?.name && selectedProduct.varieties?.length
        ? `${selectedProduct.name} - ${selectedVariant.name}`
        : selectedProduct.name;

    const sendWhatsAppOrder = (orderId: string, amount: number, productName: string) => {
      const orderWhatsAppMessage = buildCodWhatsAppMessage({
        orderId,
        productName,
        kilograms: kgValue,
        totalAmount: amount,
        address: normalizedAddress,
      });

      openWhatsAppWithMessage(WHATSAPP_ORDER_E164, orderWhatsAppMessage);
      toast.success(t.products.toastOrderPlaced.replace("{amount}", formatINR(amount)));
      resetDialogState();
    };

    const fallbackOrderId = `COD-${Date.now()}`;
    const sendFallbackOrder = () => sendWhatsAppOrder(fallbackOrderId, totalAmount, productLabel);

    try {
      if (!user) {
        toast.message(t.products.toastLoginRequired);
        sendFallbackOrder();
        return;
      }

      const authHeaders = await getFunctionAuthHeaders();
      if (!authHeaders) {
        toast.error(t.products.toastSessionExpired);
        sendFallbackOrder();
        return;
      }

      const { data: codData, error: codError } = await supabase.functions.invoke("create-cod-order", {
        headers: authHeaders,
        body: {
          productId: selectedProduct.id,
          variantId: selectedVariant?.id,
          kilograms: kgValue,
          address: normalizedAddress,
        },
      });

      if (codError || !codData) {
        const friendlyMessage = await parseEdgeFunctionError(codError, t.products.toastCreateOrderError);
        toast.error(friendlyMessage);
        sendFallbackOrder();
        return;
      }

      sendWhatsAppOrder(String(codData.internalOrderId), codData.totalAmount, codData.productName);
    } finally {
      setIsPaying(false);
    }
  };

  const handleOnlinePayment = async () => {
    if (!selectedProduct || !user) return;

    const authHeaders = await getFunctionAuthHeaders();
    if (!authHeaders) {
      toast.error(t.products.toastSessionExpired);
      setIsPaying(false);
      navigate("/login");
      return;
    }

    const sdkLoaded = await loadRazorpayScript();
    if (!sdkLoaded || !window.Razorpay) {
      toast.error(t.products.toastGatewayLoadError);
      setIsPaying(false);
      return;
    }

    const { data: orderData, error: orderError } = await supabase.functions.invoke("create-razorpay-order", {
      headers: authHeaders,
      body: {
        productId: selectedProduct.id,
        variantId: selectedVariant?.id,
        kilograms: kgValue,
      },
    });

    if (orderError || !orderData) {
      const friendlyMessage = await parseEdgeFunctionError(orderError, t.products.toastCreateOnlineOrderError);
      toast.error(friendlyMessage);
      setIsPaying(false);
      return;
    }

    const checkout = new window.Razorpay({
      key: orderData.keyId,
      amount: orderData.amountInPaise,
      currency: "INR",
      name: [t.common.shopName, t.common.shopTagline].filter(Boolean).join(" "),
      description: `${orderData.productName} - ${orderData.kilograms} kg`,
      order_id: orderData.razorpayOrderId,
      prefill: {
        email: user.email,
      },
      handler: async (response) => {
        const verifyAuthHeaders = await getFunctionAuthHeaders();
        if (!verifyAuthHeaders) {
          toast.error(t.products.toastSessionExpired);
          setIsPaying(false);
          navigate("/login");
          return;
        }

        const { data: verifyData, error: verifyError } = await supabase.functions.invoke("verify-razorpay-payment", {
          headers: verifyAuthHeaders,
          body: {
            internalOrderId: orderData.internalOrderId,
            razorpayOrderId: response.razorpay_order_id ?? orderData.razorpayOrderId,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          },
        });

        if (verifyError || !verifyData?.success) {
          const friendlyMessage = await parseEdgeFunctionError(verifyError, t.products.toastVerifyFailed);
          toast.error(friendlyMessage);
          setIsPaying(false);
          return;
        }

        toast.success(t.products.toastPaymentSuccess);
        setIsPaying(false);
        resetDialogState();
      },
      modal: {
        ondismiss: () => {
          setIsPaying(false);
          toast.message(t.products.toastPaymentCancelled);
        },
      },
      theme: { color: "#9f0b0f" },
    });

    checkout.open();
  };

  const handleAddToCart = () => {
    if (!selectedProduct) return;

    if (selectedProduct.varieties?.length && !selectedVariant) {
      toast.error(t.products.toastSelectVariant ?? "Please select a variety.");
      return;
    }

    if (kgValue <= 0) {
      toast.error(t.products.toastInvalidKg);
      return;
    }

    if (totalAmount <= 0) {
      toast.error(t.products.toastInvalidTotal);
      return;
    }

    addItem({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      variantId: selectedVariant?.id,
      variantName: selectedVariant?.name,
      unit: selectedUnit,
      unitPrice: selectedUnitPrice,
      minQuantity: selectedProduct.minQuantity,
      quantityStep: selectedProduct.quantityStep,
      quantity: kgValue,
      image: selectedProduct.image,
    });
    toast.success(t.cart.addedToCart);
    resetDialogState();
  };

  const handlePlaceOrder = async () => {
    if (!selectedProduct) return;

    if (selectedProduct.varieties?.length && !selectedVariant) {
      toast.error(t.products.toastSelectVariant ?? "Please select a variety.");
      return;
    }

    if (kgValue <= 0) {
      toast.error(t.products.toastInvalidKg);
      return;
    }

    if (totalAmount <= 0) {
      toast.error(t.products.toastInvalidTotal);
      return;
    }

    if (paymentMethod === "cod") {
      if (!validateCodAddress()) {
        return;
      }
      setIsPaying(true);
      await createCashOnDeliveryOrder();
      return;
    }

    if (!user) {
      toast.error(t.products.toastLoginRequired);
      navigate("/login");
      return;
    }

    setIsPaying(true);
    await handleOnlinePayment();
  };

  return (
    <section id="products" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">{t.products.sectionTitle}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">{t.products.heading}</h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">{t.products.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl bg-card shadow-card overflow-hidden hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  onError={(event) => {
                    if (!product.fallbackImage) return;
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = product.fallbackImage;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 sm:p-8">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{product.desc}</p>
                {product.varieties?.length ? (
                  <div className="mb-4 rounded-xl bg-secondary/50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {t.products.picklesVarietiesTitle ?? "Available varieties"}
                    </p>
                    <div className="mt-2 space-y-1">
                      {product.varieties.map((variety) => (
                        <div
                          key={variety.name}
                          className="flex items-center justify-between gap-3 text-sm text-muted-foreground"
                        >
                          <span>{variety.name}</span>
                          <span className="font-medium text-foreground">
                            {formatINR(variety.price)} {variety.unit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
                <div className="space-y-4">
                  {product.varieties?.length ? (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {t.products.startingFromLabel ?? "Starts from"}
                      </p>
                      <span className="font-display text-3xl font-bold text-primary">{formatINR(getStartingPrice(product))}</span>
                      <span className="text-muted-foreground text-sm ml-1">{getStartingUnit(product)}</span>
                    </div>
                  ) : (
                    <div>
                      <span className="font-display text-3xl font-bold text-primary">{formatINR(product.pricePerKg)}</span>
                      <span className="text-muted-foreground text-sm ml-1">{product.unit}</span>
                    </div>
                  )}
                  <div className="rounded-xl border border-border bg-secondary/40 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {t.products.paymentMethod}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {t.products.onlinePayment}
                      </span>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {t.products.codPayment}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => openOrderDialog(product, "cart")}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <ShoppingCart className="h-4 w-4" /> {t.cart.addToCart}
                    </Button>
                    <Button
                      type="button"
                      onClick={() => openOrderDialog(product)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-glow"
                    >
                      <CreditCard className="h-4 w-4" /> {t.products.order}
                    </Button>
                  </div>
                </div>
                {product.bulk && (
                  <p className="mt-4 text-xs text-primary font-medium bg-primary-light rounded-full px-3 py-1 inline-block">
                    {t.products.bulkOrders}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={Boolean(selectedProduct)} onOpenChange={closeOrderDialog}>
        <DialogContent className="w-[calc(100%-1rem)] sm:max-w-md max-h-[85dvh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
            <DialogDescription>{t.products.dialogDescription}</DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {selectedProduct?.varieties?.length ? (
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  {t.products.varietyLabel ?? "Variety"}
                </label>
                <Select value={selectedVariant?.id ?? selectedVariantId} onValueChange={setSelectedVariantId}>
                  <SelectTrigger>
                    <SelectValue placeholder={t.products.selectVariantPlaceholder ?? "Select a variety"} />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedProduct.varieties.map((variant) => (
                      <SelectItem key={variant.id} value={variant.id}>
                        {variant.name} - {formatINR(variant.price)} {variant.unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : null}
            <label htmlFor="kilograms" className="text-sm font-medium text-foreground">
              {selectedProduct?.quantityLabel ?? t.products.quantity}
            </label>
            <Input
              id="kilograms"
              type="number"
              min={selectedProduct?.minQuantity ?? 0.5}
              step={selectedProduct?.quantityStep ?? 0.5}
              value={kilograms}
              onChange={(event) => setKilograms(event.target.value)}
              placeholder={t.products.enterQuantity}
            />
            <div className="rounded-lg border border-border bg-secondary/40 px-4 py-3">
              <p className="text-sm text-muted-foreground">
                {t.products.rate}: {selectedProduct ? `${formatINR(selectedUnitPrice)} ${selectedUnit}` : ""}
              </p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {t.products.total}: {formatINR(totalAmount)}
              </p>
            </div>

            {dialogMode === "checkout" && (
              <>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">{t.products.paymentMethod}</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("online")}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                        paymentMethod === "online"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-foreground"
                      }`}
                    >
                      {t.products.onlinePayment}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cod")}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                        paymentMethod === "cod"
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-foreground"
                      }`}
                    >
                      {t.products.codPayment}
                    </button>
                  </div>
                </div>

                {paymentMethod === "cod" && (
                  <div className="space-y-3 rounded-lg border border-border p-3">
                    <p className="text-sm font-medium text-foreground">{t.products.codAddressRequired}</p>
                    <Input
                      placeholder={t.products.fullName}
                      value={codAddress.fullName}
                      onChange={(event) => setCodAddress((prev) => ({ ...prev, fullName: event.target.value }))}
                    />
                    <Input
                      placeholder={t.products.phoneNumber}
                      value={codAddress.phone}
                      onChange={(event) => setCodAddress((prev) => ({ ...prev, phone: event.target.value }))}
                    />
                    <Input
                      placeholder={t.products.line1}
                      value={codAddress.line1}
                      onChange={(event) => setCodAddress((prev) => ({ ...prev, line1: event.target.value }))}
                    />
                    <Input
                      placeholder={t.products.line2Optional}
                      value={codAddress.line2}
                      onChange={(event) => setCodAddress((prev) => ({ ...prev, line2: event.target.value }))}
                    />
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <Input
                        placeholder={t.products.city}
                        value={codAddress.city}
                        onChange={(event) => setCodAddress((prev) => ({ ...prev, city: event.target.value }))}
                      />
                      <Input
                        placeholder={t.products.state}
                        value={codAddress.state}
                        onChange={(event) => setCodAddress((prev) => ({ ...prev, state: event.target.value }))}
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <Input
                        placeholder={t.products.postalCode}
                        value={codAddress.postalCode}
                        onChange={(event) => setCodAddress((prev) => ({ ...prev, postalCode: event.target.value }))}
                      />
                      <Input
                        placeholder={t.products.country}
                        value={codAddress.country}
                        onChange={(event) => setCodAddress((prev) => ({ ...prev, country: event.target.value }))}
                      />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={resetDialogState} disabled={isPaying}>
              {t.common.cancel}
            </Button>
            {dialogMode === "cart" ? (
              <Button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  !selectedProduct ||
                  kgValue <= 0 ||
                  totalAmount <= 0 ||
                  (selectedProduct?.varieties?.length ? !selectedVariant : false)
                }
              >
                {`${t.cart.addToCart} (${formatINR(totalAmount)})`}
              </Button>
            ) : (
              <Button type="button" onClick={handlePlaceOrder} disabled={isPaying}>
                {isPaying
                  ? paymentMethod === "online"
                    ? t.products.openingPayment
                    : t.products.placingOrder
                  : paymentMethod === "online"
                    ? `${t.products.pay} ${formatINR(totalAmount)}`
                    : `${t.products.placeCodOrder} (${formatINR(totalAmount)})`}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProductsSection;

