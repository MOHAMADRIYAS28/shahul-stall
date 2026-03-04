import { Phone, MessageCircle, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import CallNowLink, { WHATSAPP_ORDER_E164 } from "@/components/CallNowLink";
import WhatsAppLink from "@/components/WhatsAppLink";

const HeroSection = () => {
  return (
    <section id="home" className="relative flex min-h-screen min-h-[100svh] items-center">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Farm fresh livestock grazing on green pastures" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 py-24 sm:py-32">
        <div className="max-w-2xl">
          <span className="inline-block mb-4 rounded-full bg-primary/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary-foreground backdrop-blur-sm animate-fade-up">
            🥩 Farm Fresh Since 1985
          </span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Farm Fresh Mutton & Beef –{" "}
            <span className="text-primary-light">Direct from Our Farm</span>
          </h1>
          <p className="text-base sm:text-lg text-primary-foreground/80 mb-8 max-w-lg animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Premium quality, hygienically processed goat meat and beef from our own farm in Colachel. Trusted by families and hotels across Tamil Nadu.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <WhatsAppLink
              phone={WHATSAPP_ORDER_E164}
              message="Hi, I want to order fresh meat"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[hsl(142,70%,40%)] px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors shadow-elevated hover:bg-[hsl(142,70%,35%)] sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" /> Order via WhatsApp
            </WhatsAppLink>
            <CallNowLink className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-glow sm:w-auto">
              <Phone className="h-5 w-5" /> Call Now
            </CallNowLink>
            <a
              href="https://maps.google.com/?q=Colachel+Market+Tamil+Nadu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 sm:w-auto"
            >
              <MapPin className="h-5 w-5" /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
