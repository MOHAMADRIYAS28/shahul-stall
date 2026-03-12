import { Phone, MessageCircle, MapPin } from "lucide-react";
import farmImg from "@/assets/farm.jpg";
import CallNowLink, { WHATSAPP_ORDER_E164 } from "@/components/CallNowLink";
import WhatsAppLink from "@/components/WhatsAppLink";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative flex min-h-screen min-h-[100svh] items-center">
      <div className="absolute inset-0">
        <img src={farmImg} alt={t.gallery.altFarm} className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-transparent md:from-foreground/80 md:via-foreground/50" />
      </div>

      <div className="relative container mx-auto px-4 py-24 sm:py-32">
        <div className="max-w-2xl">
          <span className="inline-block mb-4 rounded-full bg-primary/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary-foreground backdrop-blur-sm animate-fade-up">
            {t.hero.badge}
          </span>
          <h1
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            {t.hero.title} <span className="text-primary-light">{t.hero.titleHighlight}</span>
          </h1>
          <p
            className="text-base sm:text-lg text-primary-foreground/80 mb-8 max-w-lg animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            {t.hero.subtitle}
          </p>

          <div
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <WhatsAppLink
              phone={WHATSAPP_ORDER_E164}
              message={t.hero.whatsappMessage}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[hsl(142,70%,40%)] px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors shadow-elevated hover:bg-[hsl(142,70%,35%)] sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" /> {t.common.orderViaWhatsApp}
            </WhatsAppLink>
            <CallNowLink className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-glow sm:w-auto">
              <Phone className="h-5 w-5" /> {t.common.callNow}
            </CallNowLink>
            <a
              href="https://www.google.com/maps/place/Colachel+Market/@8.1792547,77.2541454,3a,75y,281.86h,95.07t/data=!3m7!1e1!3m5!1sOUgVA3qfpvLQfkZpuG8-mw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-5.067789739472417%26panoid%3DOUgVA3qfpvLQfkZpuG8-mw%26yaw%3D281.86031289656574!7i16384!8i8192!4m14!1m7!3m6!1s0x3b04fc3a5a6aaaab:0xb21ee4fb0434b858!2sColachel+Market!8m2!3d8.1786345!4d77.2540755!16s%2Fg%2F11kj9050wn!3m5!1s0x3b04fc3a5a6aaaab:0xb21ee4fb0434b858!8m2!3d8.1786345!4d77.2540755!16s%2Fg%2F11kj9050wn?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 sm:w-auto"
            >
              <MapPin className="h-5 w-5" /> {t.common.getDirections}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
