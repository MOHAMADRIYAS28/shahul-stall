import { useMemo, useState } from "react";
import sheepImg from "@/assets/sheep.jpg";
import cowImg from "@/assets/cow.jpg";
import farmImg from "@/assets/farm.jpg";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

type Product = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  pricePerKg: number;
  unit: string;
  quantityLabel: string;
  minQuantity: number;
  quantityStep: number;
  desc: string;
  bulk: boolean;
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

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
    };
  }
}

const products: Product[] = [
  {
    id: "goat-meat",
    name: "Premium Goat Meat (Mutton)",
    image: sheepImg,
    imageAlt: "Fresh healthy sheep on green pasture",
    pricePerKg: 800,
    unit: "per kg",
    quantityLabel: "Kilograms (kg)",
    minQuantity: 0.5,
    quantityStep: 0.5,
    desc: "Tender, farm-raised goat meat. Perfect for biriyani, curry, and traditional preparations.",
    bulk: true,
  },
  {
    id: "beef",
    name: "Fresh Beef",
    image: cowImg,
    imageAlt: "Healthy cow grazing on farmland",
    pricePerKg: 450,
    unit: "per kg",
    quantityLabel: "Kilograms (kg)",
    minQuantity: 0.5,
    quantityStep: 0.5,
    desc: "Premium quality beef from well-fed cattle. Ideal for stews, grills, and restaurant-grade dishes.",
    bulk: true,
  },
  {
    id: "farm-milk",
    name: "Farm Fresh Cow Milk",
    image: farmImg,
    imageAlt: "Farm cows in fresh pasture for daily milk collection",
    pricePerKg: 70,
    unit: "per liter",
    quantityLabel: "Liters (L)",
    minQuantity: 1,
    quantityStep: 1,
    desc: "Pure farm-fresh cow milk, hygienically collected and delivered daily.",
    bulk: true,
  },
];

const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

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

const ProductsSection = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [kilograms, setKilograms] = useState("1");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");
  const [codAddress, setCodAddress] = useState<CodAddressForm>({
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const kgValue = useMemo(() => {
    const parsed = Number(kilograms);
    return Number.isFinite(parsed) ? parsed : 0;
  }, [kilograms]);

  const totalAmount = useMemo(() => {
    if (!selectedProduct || kgValue <= 0) return 0;
    return Math.round(selectedProduct.pricePerKg * kgValue * 100) / 100;
  }, [selectedProduct, kgValue]);

  const openOrderDialog = (product: Product) => {
    setSelectedProduct(product);
    setKilograms("1");
    setPaymentMethod("online");
    setCodAddress({
      fullName: "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "India",
    });
  };

  const closeOrderDialog = (open: boolean) => {
    if (!open && !isPaying) {
      setSelectedProduct(null);
      setKilograms("1");
      setPaymentMethod("online");
      setCodAddress({
        fullName: "",
        phone: "",
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "India",
      });
    }
  };

  const validateCodAddress = () => {
    const requiredFields: Array<[keyof CodAddressForm, string]> = [
      ["fullName", "Full name"],
      ["phone", "Phone number"],
      ["line1", "Address line 1"],
      ["city", "City"],
      ["state", "State"],
      ["postalCode", "Postal code"],
      ["country", "Country"],
    ];

    for (const [key, label] of requiredFields) {
      if (!codAddress[key].trim()) {
        toast.error(`${label} is required for cash on delivery.`);
        return false;
      }
    }

    return true;
  };

  const createCashOnDeliveryOrder = async () => {
    if (!selectedProduct) return;

    const { data: codData, error: codError } = await supabase.functions.invoke("create-cod-order", {
      body: {
        productId: selectedProduct.id,
        kilograms: kgValue,
        address: {
          fullName: codAddress.fullName.trim(),
          phone: codAddress.phone.trim(),
          line1: codAddress.line1.trim(),
          line2: codAddress.line2.trim(),
          city: codAddress.city.trim(),
          state: codAddress.state.trim(),
          postalCode: codAddress.postalCode.trim(),
          country: codAddress.country.trim(),
        },
      },
    });

    if (codError || !codData) {
      toast.error(codError?.message || "Unable to place cash on delivery order.");
      setIsPaying(false);
      return;
    }

    toast.success(`Order placed! Pay ${formatINR(totalAmount)} on delivery.`);
    setIsPaying(false);
    setSelectedProduct(null);
  };

  const handleOnlinePayment = async () => {
    if (!selectedProduct || !user) return;

    const sdkLoaded = await loadRazorpayScript();
    if (!sdkLoaded || !window.Razorpay) {
      toast.error("Unable to load payment gateway. Please try again.");
      setIsPaying(false);
      return;
    }

    const { data: orderData, error: orderError } = await supabase.functions.invoke("create-razorpay-order", {
      body: {
        productId: selectedProduct.id,
        kilograms: kgValue,
      },
    });

    if (orderError || !orderData) {
      toast.error(orderError?.message || "Unable to create order. Please try again.");
      setIsPaying(false);
      return;
    }

    const checkout = new window.Razorpay({
      key: orderData.keyId,
      amount: orderData.amountInPaise,
      currency: "INR",
      name: "Sahul Hameed Mutton Stall",
      description: `${orderData.productName} - ${orderData.kilograms} kg`,
      order_id: orderData.razorpayOrderId,
      prefill: {
        email: user.email,
      },
      handler: async (response) => {
        const { data: verifyData, error: verifyError } = await supabase.functions.invoke("verify-razorpay-payment", {
          body: {
            internalOrderId: orderData.internalOrderId,
            razorpayOrderId: response.razorpay_order_id ?? orderData.razorpayOrderId,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          },
        });

        if (verifyError || !verifyData?.success) {
          toast.error(verifyError?.message || "Payment verification failed.");
          setIsPaying(false);
          return;
        }

        toast.success("Payment successful and verified. Your order is confirmed.");
        setIsPaying(false);
        setSelectedProduct(null);
      },
      modal: {
        ondismiss: () => {
          setIsPaying(false);
          toast.message("Payment cancelled.");
        },
      },
      theme: { color: "#9f0b0f" },
    });

    checkout.open();
  };

  const handlePlaceOrder = async () => {
    if (!selectedProduct) return;

    if (kgValue <= 0) {
      toast.error("Please enter a valid kilogram value.");
      return;
    }

    if (!user) {
      toast.error("Please log in before placing an order.");
      navigate("/login");
      return;
    }

    if (totalAmount <= 0) {
      toast.error("Total amount must be greater than 0.");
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

    setIsPaying(true);
    await handleOnlinePayment();
  };

  return (
    <section id="products" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">Our Products</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">
            Farm-Fresh Cuts, Daily
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            Hygienically cut and delivered fresh every morning from our own farm.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {products.map((p) => (
            <div
              key={p.id}
              className="group rounded-2xl bg-card shadow-card overflow-hidden hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 sm:p-8">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{p.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <span className="font-display text-3xl font-bold text-primary">{formatINR(p.pricePerKg)}</span>
                    <span className="text-muted-foreground text-sm ml-1">{p.unit}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openOrderDialog(p)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-glow sm:w-auto"
                  >
                    <CreditCard className="h-4 w-4" /> Order
                  </button>
                </div>
                {p.bulk && (
                  <p className="mt-4 text-xs text-primary font-medium bg-primary-light rounded-full px-3 py-1 inline-block">
                    Bulk orders available for hotels & events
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
            <DialogDescription>Select quantity and payment method to place your order.</DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            <label htmlFor="kilograms" className="text-sm font-medium text-foreground">
              {selectedProduct?.quantityLabel ?? "Quantity"}
            </label>
            <Input
              id="kilograms"
              type="number"
              min={selectedProduct?.minQuantity ?? 0.5}
              step={selectedProduct?.quantityStep ?? 0.5}
              value={kilograms}
              onChange={(e) => setKilograms(e.target.value)}
              placeholder={`Enter ${selectedProduct?.quantityLabel?.toLowerCase() ?? "quantity"}`}
            />
            <div className="rounded-lg border border-border bg-secondary/40 px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Rate: {selectedProduct ? `${formatINR(selectedProduct.pricePerKg)} per kg` : ""}
              </p>
              <p className="mt-1 text-lg font-semibold text-foreground">Total: {formatINR(totalAmount)}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Payment Method</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("online")}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    paymentMethod === "online"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-foreground"
                  }`}
                >
                  Online Payment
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
                  Cash on Delivery
                </button>
              </div>
            </div>

            {paymentMethod === "cod" && (
              <div className="space-y-3 rounded-lg border border-border p-3">
                <p className="text-sm font-medium text-foreground">Delivery Address (Required for COD)</p>
                <Input
                  placeholder="Full Name"
                  value={codAddress.fullName}
                  onChange={(e) => setCodAddress((prev) => ({ ...prev, fullName: e.target.value }))}
                />
                <Input
                  placeholder="Phone Number"
                  value={codAddress.phone}
                  onChange={(e) => setCodAddress((prev) => ({ ...prev, phone: e.target.value }))}
                />
                <Input
                  placeholder="Address Line 1"
                  value={codAddress.line1}
                  onChange={(e) => setCodAddress((prev) => ({ ...prev, line1: e.target.value }))}
                />
                <Input
                  placeholder="Address Line 2 (Optional)"
                  value={codAddress.line2}
                  onChange={(e) => setCodAddress((prev) => ({ ...prev, line2: e.target.value }))}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input
                    placeholder="City"
                    value={codAddress.city}
                    onChange={(e) => setCodAddress((prev) => ({ ...prev, city: e.target.value }))}
                  />
                  <Input
                    placeholder="State"
                    value={codAddress.state}
                    onChange={(e) => setCodAddress((prev) => ({ ...prev, state: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input
                    placeholder="Postal Code"
                    value={codAddress.postalCode}
                    onChange={(e) => setCodAddress((prev) => ({ ...prev, postalCode: e.target.value }))}
                  />
                  <Input
                    placeholder="Country"
                    value={codAddress.country}
                    onChange={(e) => setCodAddress((prev) => ({ ...prev, country: e.target.value }))}
                  />
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setSelectedProduct(null)}
              disabled={isPaying}
            >
              Cancel
            </Button>
            <Button type="button" onClick={handlePlaceOrder} disabled={isPaying}>
              {isPaying
                ? paymentMethod === "online"
                  ? "Opening payment..."
                  : "Placing order..."
                : paymentMethod === "online"
                  ? `Pay ${formatINR(totalAmount)}`
                  : `Place COD Order (${formatINR(totalAmount)})`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProductsSection;
