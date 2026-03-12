import { useMemo, useState } from "react";
import { ShoppingCart, Minus, Plus, Trash2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { WHATSAPP_ORDER_E164 } from "@/components/CallNowLink";
import { openWhatsAppWithMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const decimalFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
});

type OrderMethod = "online" | "cod";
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

const CartSheet = () => {
  const { t } = useLanguage();
  const { items, totalPrice, itemCount, updateQuantity, removeItem, clearCart } = useCart();
  const [open, setOpen] = useState(false);
  const [orderMethod, setOrderMethod] = useState<OrderMethod>("online");
  const [codAddress, setCodAddress] = useState<CodAddressForm>(createDefaultCodAddress);
  const [isSending, setIsSending] = useState(false);

  const hasItems = items.length > 0;
  const itemCountLabel = useMemo(
    () => t.cart.itemCount.replace("{count}", itemCount.toString()),
    [t.cart.itemCount, itemCount],
  );

  const handleDecrease = (id: string, step: number, current: number) => {
    updateQuantity(id, current - step);
  };

  const handleIncrease = (id: string, step: number, current: number) => {
    updateQuantity(id, current + step);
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

  const resetCodForm = () => setCodAddress(createDefaultCodAddress());

  const handleCheckout = (method: OrderMethod) => {
    if (!items.length) {
      toast.message(t.cart.empty);
      return;
    }

    if (method === "cod" && !validateCodAddress()) {
      return;
    }

    const lines = [
      t.cart.whatsappIntro,
      ...items.map((item, index) => {
        const itemTotal = formatter.format(item.unitPrice * item.quantity);
        const quantityText = decimalFormatter.format(item.quantity);
        const nameParts = [item.productName, item.variantName].filter(Boolean).join(" - ");
        return `${index + 1}. ${nameParts}: ${quantityText} ${item.unit} - ${itemTotal}`;
      }),
      `${t.cart.totalLabel}: ${formatter.format(totalPrice)}`,
      `${t.cart.paymentMethodLabel}: ${method === "online" ? t.cart.paymentOnline : t.cart.paymentCod}`,
      method === "cod"
        ? [
            `${t.products.fullName}: ${codAddress.fullName.trim()}`,
            `${t.products.phoneNumber}: ${codAddress.phone.trim()}`,
            `${t.products.line1}: ${codAddress.line1.trim()}`,
            codAddress.line2.trim() ? `${t.products.line2Optional}: ${codAddress.line2.trim()}` : null,
            `${t.products.city}: ${codAddress.city.trim()}`,
            `${t.products.state}: ${codAddress.state.trim()}`,
            `${t.products.postalCode}: ${codAddress.postalCode.trim()}`,
            `${t.products.country}: ${codAddress.country.trim() || "India"}`,
          ].filter(Boolean).join("\n")
        : null,
      t.cart.whatsappFooter,
    ].filter(Boolean) as string[];

    setIsSending(true);
    try {
      openWhatsAppWithMessage(WHATSAPP_ORDER_E164, lines.join("\n"));
      setOpen(false);
      if (method === "cod") {
        resetCodForm();
      }
    } catch (error) {
      console.error(error);
      toast.error(t.cart.whatsappError);
    }
    setIsSending(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" className="relative flex items-center gap-2 rounded-full border border-border px-4 py-2">
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          <span className="hidden text-sm font-semibold md:inline">{t.cart.viewCart}</span>
          <span className="inline text-sm font-semibold md:hidden">{itemCount}</span>
          <span
            className={cn(
              "absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground shadow-soft",
              hasItems ? "opacity-100" : "opacity-70",
            )}
            aria-hidden="true"
          >
            {itemCount}
          </span>
          <span className="sr-only">{itemCountLabel}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex h-full w-full max-w-md flex-col overflow-hidden p-0 sm:max-w-md">
        <div className="border-b border-border px-6 py-4">
          <SheetHeader>
            <SheetTitle>{t.cart.title}</SheetTitle>
            <SheetDescription>{t.cart.subtitle}</SheetDescription>
          </SheetHeader>
        </div>
        {!hasItems ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingCart className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
            <p className="text-base font-semibold text-foreground">{t.cart.empty}</p>
            <p className="text-sm text-muted-foreground">{t.cart.emptyCta}</p>
            <Button onClick={() => setOpen(false)} className="mt-2 rounded-full px-6">
              {t.cart.addToCart}
            </Button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-6 py-3">
              <p className="text-sm font-medium text-muted-foreground">{itemCountLabel}</p>
              <Button type="button" variant="ghost" size="sm" onClick={clearCart}>
                <Trash2 className="mr-2 h-4 w-4" />
                {t.cart.clearCart}
              </Button>
            </div>
            <ScrollArea className="flex-1 px-6">
              <div className="space-y-4 pb-24">
                <ul className="space-y-4 pt-4">
                  {items.map((item) => (
                    <li key={item.id} className="rounded-2xl border border-border p-4 shadow-sm">
                      <div className="flex items-start gap-3">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.productName}
                            className="h-16 w-16 rounded-xl object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-secondary text-lg font-semibold text-primary">
                            {item.productName.slice(0, 1)}
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{item.productName}</p>
                          {item.variantName ? (
                            <p className="text-sm text-muted-foreground">{item.variantName}</p>
                          ) : null}
                          <p className="text-sm text-muted-foreground">
                            {formatter.format(item.unitPrice)} / {item.unit}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <div className="flex items-center rounded-full border border-border">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 rounded-full"
                                onClick={() => handleDecrease(item.id, item.quantityStep, item.quantity)}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="px-3 text-sm font-semibold">
                                {decimalFormatter.format(item.quantity)} {item.unit}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 rounded-full"
                                onClick={() => handleIncrease(item.id, item.quantityStep, item.quantity)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            <Button type="button" variant="outline" size="sm" onClick={() => removeItem(item.id)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              {t.cart.remove}
                            </Button>
                          </div>
                        </div>
                      </div>
                      <Separator className="my-3" />
                      <div className="flex items-center justify-between text-sm font-semibold">
                        <span>{t.cart.totalLabel}</span>
                        <span>{formatter.format(item.unitPrice * item.quantity)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
                  <div className="flex items-center justify-between text-base font-semibold">
                    <span>{t.cart.totalLabel}</span>
                    <span>{formatter.format(totalPrice)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{t.cart.note}</p>
                  <div>
                    <div className="text-sm font-medium text-foreground">{t.cart.paymentMethodLabel}</div>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setOrderMethod("online")}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                          orderMethod === "online"
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground"
                        }`}
                      >
                        {t.cart.paymentOnline}
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderMethod("cod")}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                          orderMethod === "cod"
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground"
                        }`}
                      >
                        {t.cart.paymentCod}
                      </button>
                    </div>
                  </div>
                  {orderMethod === "cod" && (
                    <div className="space-y-2 rounded-xl border border-border bg-background/60 p-3">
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
                </div>
              </div>
            </ScrollArea>
            <div className="border-t border-border bg-background px-6 py-4">
              <Button className="w-full rounded-full" onClick={() => handleCheckout(orderMethod)} disabled={isSending}>
                <Send className="mr-2 h-4 w-4" />
                {orderMethod === "online" ? t.cart.checkoutOnline : t.cart.checkoutCod}
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;
