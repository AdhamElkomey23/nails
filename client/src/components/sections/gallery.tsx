import frenchManicureImg from "@assets/generated_images/French_manicure_service_05fc5f24.png";
import gelNailArtImg from "@assets/generated_images/Gel_nail_art_service_db0d9aaa.png";
import luxuryPedicureImg from "@assets/generated_images/Luxury_pedicure_service_ba96a468.png";
import classicManicureImg from "@assets/generated_images/Classic_manicure_service_12655f2d.png";
import ombreNailImg from "@assets/generated_images/Ombre_nail_design_b5a9198c.png";
import chromeNailImg from "@assets/generated_images/Chrome_nail_art_759ea9fb.png";
import spaPackageImg from "@assets/generated_images/Spa_experience_package_3b8fd2ae.png";
import handSpaImg from "@assets/generated_images/Hand_spa_treatment_a3cbb113.png";
import crystalNailImg from "@assets/generated_images/Crystal_nail_embellishments_2dd53bb9.png";
import heroImage from "@assets/generated_images/Luxury_spa_salon_hero_6d423e0d.png";

const galleryImages = [
  { id: 1, src: frenchManicureImg, alt: "Elegant French manicure" },
  { id: 2, src: gelNailArtImg, alt: "Artistic gel nail design" },
  { id: 3, src: luxuryPedicureImg, alt: "Luxury pedicure treatment" },
  { id: 4, src: classicManicureImg, alt: "Classic manicure service" },
  { id: 5, src: ombreNailImg, alt: "Ombré nail design" },
  { id: 6, src: chromeNailImg, alt: "Chrome mirror finish nails" },
  { id: 7, src: spaPackageImg, alt: "Spa experience package" },
  { id: 8, src: handSpaImg, alt: "Hand spa treatment" },
  { id: 9, src: crystalNailImg, alt: "Crystal nail embellishments" },
  { id: 10, src: heroImage, alt: "Luxury spa interior" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-gallery-title">
            Our Gallery
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto" data-testid="text-gallery-subtitle">
            Explore our portfolio of exquisite nail artistry and luxurious spa treatments
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`overflow-hidden rounded-md hover-elevate transition-all duration-300 ${
                index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              data-testid={`gallery-image-${image.id}`}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
