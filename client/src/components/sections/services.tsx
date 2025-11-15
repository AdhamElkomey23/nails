import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import frenchManicureImg from "@assets/generated_images/French_manicure_service_05fc5f24.png";
import gelNailArtImg from "@assets/generated_images/Gel_nail_art_service_db0d9aaa.png";
import luxuryPedicureImg from "@assets/generated_images/Luxury_pedicure_service_ba96a468.png";
import classicManicureImg from "@assets/generated_images/Classic_manicure_service_12655f2d.png";
import ombreNailImg from "@assets/generated_images/Ombre_nail_design_b5a9198c.png";
import chromeNailImg from "@assets/generated_images/Chrome_nail_art_759ea9fb.png";

const services = [
  {
    id: "1",
    name: "Classic Manicure",
    description: "Traditional nail care with cuticle treatment, shaping, and polish application",
    duration: 45,
    price: 3500,
    category: "manicure",
    image: classicManicureImg,
  },
  {
    id: "2",
    name: "French Manicure",
    description: "Timeless elegance with natural pink base and white tips for a sophisticated look",
    duration: 60,
    price: 4500,
    category: "manicure",
    image: frenchManicureImg,
  },
  {
    id: "3",
    name: "Gel Nail Art",
    description: "Long-lasting gel polish with custom artistic designs and embellishments",
    duration: 90,
    price: 7500,
    category: "nail-art",
    image: gelNailArtImg,
  },
  {
    id: "4",
    name: "Luxury Pedicure",
    description: "Complete foot care with exfoliation, massage, and premium polish application",
    duration: 75,
    price: 6500,
    category: "pedicure",
    image: luxuryPedicureImg,
  },
  {
    id: "5",
    name: "Ombré Nails",
    description: "Gradient color transition from soft pink to champagne gold for modern elegance",
    duration: 75,
    price: 6500,
    category: "nail-art",
    image: ombreNailImg,
  },
  {
    id: "6",
    name: "Chrome Finish",
    description: "Mirror-like metallic finish with rose gold chrome for a futuristic look",
    duration: 60,
    price: 5500,
    category: "nail-art",
    image: chromeNailImg,
  },
];

export function Services() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Discover our comprehensive range of premium nail care and spa treatments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-service-${service.id}`}>
              <CardHeader className="p-0">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-2xl md:text-3xl font-normal" data-testid={`text-service-name-${service.id}`}>
                    {service.name}
                  </h3>
                  <Badge variant="secondary" className="shrink-0 uppercase text-xs tracking-wider" data-testid={`badge-category-${service.id}`}>
                    {service.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground font-light leading-relaxed" data-testid={`text-service-description-${service.id}`}>
                  {service.description}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground" data-testid={`text-service-duration-${service.id}`}>
                    {service.duration} min
                  </span>
                  <span className="text-lg font-serif" data-testid={`text-service-price-${service.id}`}>
                    ${(service.price / 100).toFixed(2)}
                  </span>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button
                  onClick={scrollToBooking}
                  className="w-full uppercase tracking-widest"
                  data-testid={`button-book-service-${service.id}`}
                >
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
