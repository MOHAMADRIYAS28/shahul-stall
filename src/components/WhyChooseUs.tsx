import { Leaf, Users, Scissors, ShieldCheck, BadgeIndianRupee } from "lucide-react";

const features = [
  { icon: Leaf, title: "Own Farm Supply", desc: "All livestock raised on our own farm — no outsourcing." },
  { icon: Users, title: "No Middlemen", desc: "Direct farm-to-table supply chain keeps quality high and prices fair." },
  { icon: Scissors, title: "Fresh Daily Cut", desc: "All meat is freshly cut every morning for maximum freshness." },
  { icon: ShieldCheck, title: "Hygienic Handling", desc: "Strict hygiene standards from processing to delivery." },
  { icon: BadgeIndianRupee, title: "Fair Pricing", desc: "Honest pricing without hidden charges. Bulk discounts available." },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">Why Choose Us</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">
            The Sahul Hameed Difference
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group rounded-2xl bg-background p-6 sm:p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary-light flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <f.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
