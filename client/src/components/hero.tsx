import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import heroBg from "@/assets/hero-headlight.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40 z-10" />
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
        <img
          src={heroBg}
          alt="Luxury Car Headlight"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container relative z-20 px-4 md:px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base">
              Premium Automotive Care
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground leading-[0.9] tracking-tight mb-6">
              RESTORE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                CLARITY
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Professional headlight restoration service that brings back the showroom shine. Enhance visibility, safety, and aesthetics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-12 px-8 text-base">
                Book Service
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-transparent border-white/20 text-white hover:bg-white/10">
                View Gallery <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
