import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection("hero")}
            className="font-serif text-2xl md:text-3xl font-light tracking-wide hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-all"
            data-testid="button-logo"
          >
            Missy Nail & Spa
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-all"
              data-testid="link-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("experiences")}
              className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-all"
              data-testid="link-experiences"
            >
              Experiences
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-all"
              data-testid="link-gallery"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-all"
              data-testid="link-contact"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection("booking")}
              className="uppercase tracking-widest"
              data-testid="button-book-nav"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="flex flex-col gap-2 p-4">
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-4 py-3 rounded-md text-left transition-all"
                data-testid="link-services-mobile"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("experiences")}
                className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-4 py-3 rounded-md text-left transition-all"
                data-testid="link-experiences-mobile"
              >
                Experiences
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-4 py-3 rounded-md text-left transition-all"
                data-testid="link-gallery-mobile"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm uppercase tracking-widest hover-elevate active-elevate-2 px-4 py-3 rounded-md text-left transition-all"
                data-testid="link-contact-mobile"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("booking")}
                className="uppercase tracking-widest mt-2"
                data-testid="button-book-mobile"
              >
                Book Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
