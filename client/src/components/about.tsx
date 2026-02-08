import { Button } from "@/components/ui/button";
import serviceImg from "@/assets/polishing-service.png";
import { Check } from "lucide-react";

export default function About() {
  const benefits = [
    "Improved Night Visibility",
    "Enhanced Vehicle Appearance",
    "Increased Resale Value",
    "Mobile Service Available",
    "1-Year Warranty",
    "Eco-Friendly Products"
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square md:aspect-video lg:aspect-square overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
            <img 
              src={serviceImg} 
              alt="Polishing Process" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Precision & Excellence <br />
              <span className="text-primary">In Every Detail</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At Diona, we specialize exclusively in automotive lighting restoration. Unlike general car washes, we use a scientific multi-step process to physically remove oxidation rather than just covering it up.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {benefits.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-white text-background hover:bg-white/90 font-semibold">
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
