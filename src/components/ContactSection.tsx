import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import CallNowLink, {
  SHOP_PHONE_PRIMARY_DISPLAY,
  SHOP_PHONE_SECONDARY_DISPLAY,
  SHOP_PHONE_PRIMARY_E164,
  SHOP_PHONE_SECONDARY_E164,
  WHATSAPP_ORDER_E164,
} from "@/components/CallNowLink";
import WhatsAppLink from "@/components/WhatsAppLink";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">Contact Us</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">
            Visit Us or Place Your Order
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">Phone</h3>
                <CallNowLink
                  phoneE164={SHOP_PHONE_PRIMARY_E164}
                  phoneDisplay={SHOP_PHONE_PRIMARY_DISPLAY}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  {SHOP_PHONE_PRIMARY_DISPLAY}
                </CallNowLink>
                <CallNowLink
                  phoneE164={SHOP_PHONE_SECONDARY_E164}
                  phoneDisplay={SHOP_PHONE_SECONDARY_DISPLAY}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  {SHOP_PHONE_SECONDARY_DISPLAY}
                </CallNowLink>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <MessageCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">WhatsApp</h3>
                <WhatsAppLink
                  phone={WHATSAPP_ORDER_E164}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Chat on WhatsApp: {SHOP_PHONE_PRIMARY_DISPLAY}
                </WhatsAppLink>
                <WhatsAppLink
                  phone={SHOP_PHONE_SECONDARY_E164}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Chat on WhatsApp: {SHOP_PHONE_SECONDARY_DISPLAY}
                </WhatsAppLink>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">Business Hours</h3>
                <p className="text-muted-foreground text-sm">Monday – Saturday: 6:00 AM – 8:00 PM</p>
                <p className="text-muted-foreground text-sm">Sunday: 6:00 AM – 1:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-background shadow-soft">
              <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-display font-bold text-foreground mb-1">Address</h3>
                <p className="text-muted-foreground text-sm">
                  Sahul Hameed Mutton Stall,<br />
                  Colachel Market, Colachel,<br />
                  Kanyakumari District, Tamil Nadu, India
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-card h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.8!2d77.25!3d8.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOCwgQ29sYWNoZWwgTWFya2V0!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sahul Hameed Mutton Stall location on Google Maps"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
