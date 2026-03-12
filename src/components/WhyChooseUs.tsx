import { Leaf, Users, Scissors, ShieldCheck, BadgeIndianRupee } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WhyChooseUs = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Leaf, title: t.whyUs.ownFarmTitle, desc: t.whyUs.ownFarmDesc },
    { icon: Users, title: t.whyUs.noMiddlemenTitle, desc: t.whyUs.noMiddlemenDesc },
    { icon: Scissors, title: t.whyUs.freshCutTitle, desc: t.whyUs.freshCutDesc },
    { icon: ShieldCheck, title: t.whyUs.hygienicTitle, desc: t.whyUs.hygienicDesc },
    { icon: BadgeIndianRupee, title: t.whyUs.fairPricingTitle, desc: t.whyUs.fairPricingDesc },
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">{t.whyUs.sectionTitle}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">{t.whyUs.heading}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group rounded-2xl bg-background p-6 sm:p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <feature.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
