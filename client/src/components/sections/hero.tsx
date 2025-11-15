import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/Luxury_spa_salon_hero_6d423e0d.png";

export function Hero() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury spa interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 tracking-wide" data-testid="text-hero-title">
          Experience Luxury
          <br />
          <span className="text-primary-foreground">Nail Artistry</span>
        </h1>
        <p className="text-lg md:text-xl text-white/90 font-light tracking-wide mb-12 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
          Indulge in premium nail care and spa treatments in an atmosphere of
          elegance and tranquility
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={scrollToBooking}
            className="uppercase tracking-widest px-8 py-6 text-base bg-primary/90 backdrop-blur-md hover:bg-primary border border-primary-border"
            data-testid="button-book-hero"
          >
            Book Your Experience
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToServices}
            className="uppercase tracking-widest px-8 py-6 text-base bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            data-testid="button-explore-hero"
          >
            Explore Services
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white transition-all hover-elevate active-elevate-2 p-2 rounded-full"
        data-testid="button-scroll-indicator"
        aria-label="Scroll to services"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </button>
    </section>
  );
}
