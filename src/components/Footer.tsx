import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display text-xl font-bold mb-2">Sahul Hameed</h3>
            <p className="text-xs tracking-widest uppercase opacity-60 mb-4">Mutton Stall</p>
            <p className="text-sm opacity-70 leading-relaxed">
              Premium farm-fresh mutton and beef from our own farm. Trusted by families and hotels across Tamil Nadu since 1985.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["Home", "About", "Products", "Why Us", "Gallery", "Contact"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase().replace(" ", "-")}`}
                  className="block text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Address</h4>
            <p className="text-sm opacity-70 leading-relaxed mb-6">
              Colachel Market, Colachel,<br />
              Kanyakumari District,<br />
              Tamil Nadu, India
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} Sahul Hameed Mutton Stall. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
