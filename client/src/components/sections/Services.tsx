import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Eye, Zap, Wind, Cpu, Activity, Gauge } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Wind,
    title: "Klima Uređaji",
    description: "Punjenje (5k), Dezinfekcija (3k), Combo cena (6.5k). Kompletna provera i održavanje.",
  },
  {
    icon: Cpu,
    title: "Softverske Greške",
    description: "Dpf samo softverski ili sa vadjenjem, egr, adblue rešenja. Profesionalna dijagnostika.",
  },
  {
    icon: Sparkles,
    title: "Restauracija Farova",
    description: "Cena 5k sa polimerizacijom. Vraćanje fabričkog sjaja i dugotrajna zaštita sočiva.",
  },
  {
    icon: Gauge,
    title: "Chip Tuning Stage 1",
    description: "Optimizacija performansi motora (150-300e u zavisnosti od starosti auta).",
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
            Naša Ekspertiza
          </h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold text-white">
            Usluge i Cene
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="bg-card/40 border-white/5 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 group h-full backdrop-blur-xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
                <CardHeader className="p-0 mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-3xl text-white font-display mb-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 relative z-10">
                  <CardDescription className="text-gray-200 text-xl leading-relaxed font-normal">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}