import farmImg from "@/assets/farm.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  const stats = [
    { num: "10K+", label: t.about.happyCustomers },
    { num: "50+", label: t.about.hotelPartners },
    { num: "100%", label: t.about.farmRaised },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div className="relative">
            <img
              src={farmImg}
              alt={t.gallery.altFarm}
              className="rounded-2xl shadow-card w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-6 shadow-elevated hidden md:block">
              <p className="font-display text-3xl font-bold">38+</p>
              <p className="text-sm opacity-90">{t.about.yearsOfTrust}</p>
            </div>
          </div>

          <div>
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">{t.about.sectionTitle}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-6">{t.about.heading}</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">{t.about.description1}</p>
            <p className="text-muted-foreground leading-relaxed mb-6">{t.about.description2}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-background shadow-soft">
                  <p className="font-display text-2xl font-bold text-primary">{stat.num}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
