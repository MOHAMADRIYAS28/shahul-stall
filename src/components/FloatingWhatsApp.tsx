import { MessageCircle } from "lucide-react";
import { WHATSAPP_ORDER_E164 } from "@/components/CallNowLink";
import WhatsAppLink from "@/components/WhatsAppLink";

const FloatingWhatsApp = () => {
  return (
    <WhatsAppLink
      phone={WHATSAPP_ORDER_E164}
      message="Hi, I want to order fresh meat"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,40%)] text-primary-foreground flex items-center justify-center shadow-elevated hover:scale-110 transition-transform duration-300"
      rel="noopener noreferrer"
      aria-label="Order via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </WhatsAppLink>
  );
};

export default FloatingWhatsApp;
