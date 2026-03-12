import { MessageCircle } from "lucide-react";
import { WHATSAPP_ORDER_E164 } from "@/components/CallNowLink";
import WhatsAppLink from "@/components/WhatsAppLink";
import { useLanguage } from "@/contexts/LanguageContext";

const FloatingWhatsApp = () => {
  const { t } = useLanguage();

  return (
    <WhatsAppLink
      phone={WHATSAPP_ORDER_E164}
      message={t.products.whatsappOrderMessage}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 h-14 w-14 rounded-full bg-[hsl(142,70%,40%)] text-primary-foreground flex items-center justify-center shadow-elevated transition-transform duration-300 hover:scale-110 touch-manipulation"
      rel="noopener noreferrer"
      aria-label={t.common.orderViaWhatsApp}
    >
      <MessageCircle className="h-6 w-6" />
    </WhatsAppLink>
  );
};

export default FloatingWhatsApp;
