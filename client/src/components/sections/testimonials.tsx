import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Martinez",
    service: "Ultimate Spa Experience",
    rating: 5,
    review:
      "Absolutely stunning service! The attention to detail and luxurious atmosphere made this the best spa experience I've ever had. My nails have never looked better.",
  },
  {
    id: 2,
    name: "Emily Chen",
    service: "Bridal Beauty Package",
    rating: 5,
    review:
      "The bridal package was perfect for my wedding day. The team was professional, talented, and made sure every detail was flawless. Highly recommend!",
  },
  {
    id: 3,
    name: "Jessica Williams",
    service: "Gel Nail Art",
    rating: 5,
    review:
      "The nail art is absolutely incredible! Such creative designs and the quality is outstanding. The gel has lasted weeks without chipping. Worth every penny.",
  },
  {
    id: 4,
    name: "Amanda Rodriguez",
    service: "Luxury Pedicure",
    rating: 5,
    review:
      "From the moment I walked in, I felt pampered. The pedicure was heavenly - the massage, the attention to detail, and the beautiful result exceeded my expectations.",
  },
  {
    id: 5,
    name: "Rachel Thompson",
    service: "Crystal Artistry",
    rating: 5,
    review:
      "The crystal nail art is pure elegance! Each crystal is placed with such precision. I get compliments everywhere I go. This is my new go-to salon.",
  },
  {
    id: 6,
    name: "Michelle Davis",
    service: "French Manicure",
    rating: 5,
    review:
      "Classic and timeless! The French manicure was executed perfectly. The salon's ambiance is so relaxing and sophisticated. I'll definitely be returning regularly.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 lg:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-testimonials-title">
            What Our Clients Say
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto" data-testid="text-testimonials-subtitle">
            Discover why our clients choose Missy Nail & Spa for their beauty needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover-elevate transition-all duration-300" data-testid={`card-testimonial-${testimonial.id}`}>
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-primary text-primary"
                      data-testid={`star-${testimonial.id}-${i}`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground font-light leading-relaxed italic" data-testid={`text-review-${testimonial.id}`}>
                  "{testimonial.review}"
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="font-medium" data-testid={`text-client-name-${testimonial.id}`}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider" data-testid={`text-service-received-${testimonial.id}`}>
                    {testimonial.service}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
