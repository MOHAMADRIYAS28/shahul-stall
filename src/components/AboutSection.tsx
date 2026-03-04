import farmImg from "@/assets/farm.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div className="relative">
            <img
              src={farmImg}
              alt="Sahul Hameed's farm with livestock"
              className="rounded-2xl shadow-card w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-6 shadow-elevated hidden md:block">
              <p className="font-display text-3xl font-bold">38+</p>
              <p className="text-sm opacity-90">Years of Trust</p>
            </div>
          </div>

          <div>
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">Our Story</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-6">
              A Legacy of Farm-Fresh Quality
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For over three decades, the Sahul Hameed family has been raising livestock on our own farms in the lush countryside near Colachel. What started as a small family venture has grown into one of the most trusted names for fresh mutton and beef in the region.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Every animal is raised with care, fed natural diets, and processed under strict hygienic conditions. We believe in no middlemen — from our farm to your table, ensuring the freshest quality at fair prices. Hotels, restaurants, and families across Tamil Nadu trust us for their daily meat needs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { num: "10K+", label: "Happy Customers" },
                { num: "50+", label: "Hotel Partners" },
                { num: "100%", label: "Farm Raised" },
              ].map((stat) => (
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
