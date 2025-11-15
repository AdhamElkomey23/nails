import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import spaPackageImg from "@assets/generated_images/Spa_experience_package_3b8fd2ae.png";
import handSpaImg from "@assets/generated_images/Hand_spa_treatment_a3cbb113.png";
import crystalNailImg from "@assets/generated_images/Crystal_nail_embellishments_2dd53bb9.png";

const experiences = [
  {
    id: "exp-1",
    name: "Ultimate Spa Experience",
    description: "Immerse yourself in pure luxury with our signature full-service package",
    duration: 180,
    price: 18500,
    image: spaPackageImg,
    includes: [
      "Luxury Manicure & Pedicure",
      "Hand & Foot Massage",
      "Aromatherapy Treatment",
      "Complimentary Champagne",
      "Paraffin Wax Treatment",
    ],
  },
  {
    id: "exp-2",
    name: "Bridal Beauty Package",
    description: "Look flawless on your special day with our comprehensive bridal treatment",
    duration: 150,
    price: 15500,
    image: handSpaImg,
    includes: [
      "Trial Session Included",
      "Premium Gel Manicure",
      "Luxury Pedicure",
      "Custom Nail Art Design",
      "Touch-up Kit Provided",
    ],
  },
  {
    id: "exp-3",
    name: "Crystal Artistry",
    description: "Exquisite nail art featuring delicate crystal embellishments and custom designs",
    duration: 120,
    price: 12500,
    image: crystalNailImg,
    includes: [
      "Gel Base Application",
      "Hand-Applied Crystals",
      "Custom Design Consultation",
      "Premium Top Coat",
      "Extended Wear Guarantee",
    ],
  },
];

export function SignatureExperiences() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="experiences" className="py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 uppercase tracking-wider" data-testid="badge-signature">
            Signature Packages
          </Badge>
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-experiences-title">
            Curated Experiences
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto" data-testid="text-experiences-subtitle">
            Indulge in our exclusive signature packages designed for ultimate relaxation and beauty
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {experiences.map((experience, index) => (
            <Card
              key={experience.id}
              className={`overflow-hidden hover-elevate transition-all duration-300 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
              data-testid={`card-experience-${experience.id}`}
            >
              <div className={`${index === 0 ? "md:flex" : ""}`}>
                <CardHeader className={`p-0 ${index === 0 ? "md:w-1/2" : ""}`}>
                  <div className={`${index === 0 ? "h-full min-h-[400px]" : "aspect-[4/3]"} overflow-hidden`}>
                    <img
                      src={experience.image}
                      alt={experience.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </CardHeader>
                <div className={`flex flex-col ${index === 0 ? "md:w-1/2" : ""}`}>
                  <CardContent className="p-8 flex-1 space-y-4">
                    <div>
                      <h3 className="font-serif text-3xl md:text-4xl font-normal mb-2" data-testid={`text-experience-name-${experience.id}`}>
                        {experience.name}
                      </h3>
                      <p className="text-muted-foreground font-light leading-relaxed" data-testid={`text-experience-description-${experience.id}`}>
                        {experience.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm uppercase tracking-widest text-muted-foreground font-medium">
                        Package Includes:
                      </p>
                      <ul className="space-y-2" data-testid={`list-experience-includes-${experience.id}`}>
                        {experience.includes.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span className="text-sm font-light">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground" data-testid={`text-experience-duration-${experience.id}`}>
                        {experience.duration} min
                      </span>
                      <span className="text-2xl font-serif" data-testid={`text-experience-price-${experience.id}`}>
                        ${(experience.price / 100).toFixed(2)}
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="p-8 pt-0">
                    <Button
                      onClick={scrollToBooking}
                      className="w-full uppercase tracking-widest"
                      size="lg"
                      data-testid={`button-book-experience-${experience.id}`}
                    >
                      Reserve Experience
                    </Button>
                  </CardFooter>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
