import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import CallNowLink, {
  SHOP_PHONE_PRIMARY_DISPLAY,
  SHOP_PHONE_PRIMARY_E164,
  WHATSAPP_ORDER_E164,
} from "@/components/CallNowLink";
import WhatsAppLink from "@/components/WhatsAppLink";
import { useLanguage } from "@/contexts/LanguageContext";

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">{t.contact.sectionTitle}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">{t.contact.heading}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">{t.contact.phone}</h3>
                <CallNowLink
                  phoneE164={SHOP_PHONE_PRIMARY_E164}
                  phoneDisplay={SHOP_PHONE_PRIMARY_DISPLAY}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  {SHOP_PHONE_PRIMARY_DISPLAY}
                </CallNowLink>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <MessageCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">{t.contact.whatsapp}</h3>
                <WhatsAppLink phone={WHATSAPP_ORDER_E164} className="text-muted-foreground hover:text-primary transition-colors">
                  {t.contact.chatOnWhatsApp}: {SHOP_PHONE_PRIMARY_DISPLAY}
                </WhatsAppLink>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">{t.contact.businessHours}</h3>
                <p className="text-muted-foreground text-sm">{t.contact.monToSat}</p>
                <p className="text-muted-foreground text-sm">{t.contact.sunday}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">{t.contact.address}</h3>
                <p className="text-muted-foreground text-sm">
                  {t.contact.addressLine1}
                  <br />
                  {t.contact.addressLine2}
                  <br />
                  {t.contact.addressLine3}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-card h-full min-h-[280px] sm:min-h-[400px]">
            <iframe
              src="https://www.google.com/maps?q=Colachel+Market+Tamil+Nadu&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "100%" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t.contact.mapTitle}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
