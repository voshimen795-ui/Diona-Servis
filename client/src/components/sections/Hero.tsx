import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-headlight.png";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-background/40 z-10" />
        <img
          src={heroBg}
          alt="Luxury car headlight detail"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
              Diona Premium Detailing
            </h2>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-6 leading-tight">
              DIONA <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 text-5xl md:text-7xl">
                Savršen Sjaj Farova
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed font-light">
              Diona je specijalizovana za profesionalno poliranje i zaštitu farova. 
              Vraćamo fabrički sjaj i osiguravamo vašu bezbednost na putu.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 text-lg">
                Zakažite Termin
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 rounded-full px-10 h-14 text-lg group">
                Naše Usluge
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}