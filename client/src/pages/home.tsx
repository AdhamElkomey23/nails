import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { SignatureExperiences } from "@/components/sections/signature-experiences";
import { BookingSection } from "@/components/sections/booking-section";
import { Gallery } from "@/components/sections/gallery";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { Navigation } from "@/components/navigation";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <SignatureExperiences />
      <BookingSection />
      <Gallery />
      <Testimonials />
      <Contact />
    </div>
  );
}
