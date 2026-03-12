import farmImg from "@/assets/farm.jpg";
import shopImg from "@/assets/shop-interior.jpg";
import meatImg from "@/assets/fresh-meat.jpg";
import sheepImg from "@/assets/sheep.jpg";
import cowImg from "@/assets/cow.jpg";
import heroImg from "@/assets/hero-bg.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const GallerySection = () => {
  const { t } = useLanguage();

  const images = [
    { src: farmImg, alt: t.gallery.altFarm },
    { src: shopImg, alt: t.gallery.altShop },
    { src: meatImg, alt: t.gallery.altMeat },
    { src: sheepImg, alt: t.gallery.altSheep },
    { src: cowImg, alt: t.gallery.altCow },
    { src: heroImg, alt: t.gallery.altPanoramic },
  ];

  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">{t.gallery.sectionTitle}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">{t.gallery.heading}</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 || index === 5 ? "md:col-span-2 aspect-[2/1]" : "aspect-square"
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-end">
                <p className="text-primary-foreground text-sm font-medium p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
