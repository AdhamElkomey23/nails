import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Will connect to backend in Phase 3
    console.log("Contact form submitted");
  };

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto" data-testid="text-contact-subtitle">
            We'd love to hear from you. Reach out for inquiries or special requests
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-serif font-light" data-testid="text-contact-form-title">
                Send Us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="contact-name" className="text-sm uppercase tracking-wide">
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    placeholder="Your name"
                    className="mt-2"
                    data-testid="input-contact-name"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-email" className="text-sm uppercase tracking-wide">
                    Email
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    className="mt-2"
                    data-testid="input-contact-email"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-phone" className="text-sm uppercase tracking-wide">
                    Phone (Optional)
                  </Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="mt-2"
                    data-testid="input-contact-phone"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-message" className="text-sm uppercase tracking-wide">
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="How can we help you?"
                    className="mt-2 min-h-[120px] resize-none"
                    data-testid="textarea-contact-message"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full uppercase tracking-widest"
                  data-testid="button-send-message"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Business Information */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-serif font-light" data-testid="text-info-title">
                  Visit Us
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Location</p>
                    <p className="text-sm text-muted-foreground" data-testid="text-address">
                      123 Luxury Lane
                      <br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Phone</p>
                    <a
                      href="tel:+15551234567"
                      className="text-sm text-muted-foreground hover-elevate active-elevate-2 inline-block px-1 rounded transition-all"
                      data-testid="link-phone"
                    >
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Email</p>
                    <a
                      href="mailto:hello@missynailspa.com"
                      className="text-sm text-muted-foreground hover-elevate active-elevate-2 inline-block px-1 rounded transition-all"
                      data-testid="link-email"
                    >
                      hello@missynailspa.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Hours</p>
                    <div className="text-sm text-muted-foreground space-y-1" data-testid="text-hours">
                      <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
                      <p>Saturday: 10:00 AM - 7:00 PM</p>
                      <p>Sunday: 11:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-serif font-light">
                  Follow Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="hover-elevate active-elevate-2"
                    data-testid="button-instagram"
                    asChild
                  >
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <Instagram className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="hover-elevate active-elevate-2"
                    data-testid="button-facebook"
                    asChild
                  >
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <Facebook className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground font-light" data-testid="text-footer">
            © 2025 Missy Nail & Spa. All rights reserved. | Crafted with elegance and care
          </p>
        </div>
      </div>
    </section>
  );
}
