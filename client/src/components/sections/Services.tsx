import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Wind, Cpu, Gauge, Award, X, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Wind,
    title: "Klima Uređaji",
    description: "Punjenje (5k), Dezinfekcija (3k), Combo cena (6.5k). Kompletna provera i održavanje.",
    hasWarranty: true,
    details: {
      intro: "Kompletno servisiranje auto klime sa profesionalnom opremom i certificiranim freonom.",
      items: [
        { name: "Punjenje klime", price: "5.000 RSD", desc: "Vakuumiranje sistema, provera curenja, dopuna freona R134a ili R1234yf." },
        { name: "Dezinfekcija klime", price: "3.000 RSD", desc: "Uklanjanje bakterija, gljivica i neprijatnih mirisa iz ventilacionog sistema." },
        { name: "Combo paket", price: "6.500 RSD", desc: "Punjenje + dezinfekcija po povoljnijoj ceni. Kompletna provera i servis." },
      ],
      warranty: "Garancija na punjenje klime i kvalitet freona.",
    },
  },
  {
    icon: Cpu,
    title: "Softverske Greške",
    description: "Dpf samo softverski ili sa vadjenjem, egr, adblue rešenja. Profesionalna dijagnostika.",
    hasWarranty: true,
    details: {
      intro: "Profesionalno uklanjanje softverskih grešaka sa najnovijom dijagnostičkom opremom.",
      items: [
        { name: "DPF samo softverski", price: "Po dogovoru", desc: "Softversko isključivanje DPF filtera bez fizičkog vađenja." },
        { name: "DPF softverski + vađenje", price: "Po dogovoru", desc: "Kompletno rešenje: softversko isključivanje i fizičko vađenje DPF filtera." },
        { name: "DPF + EGR (samo softverski)", price: "Po dogovoru", desc: "Softversko isključivanje oba sistema za optimalan rad motora." },
        { name: "DPF + EGR (+ vađenje)", price: "Po dogovoru", desc: "Kompletno uklanjanje DPF i EGR sistema, softverski i fizički." },
        { name: "AdBlue isključivanje", price: "Po dogovoru", desc: "Softversko rešenje za AdBlue sistem bez grešaka na tabli." },
      ],
      warranty: "Garancija na softver i rad bez grešaka na tabli.",
    },
  },
  {
    icon: Sparkles,
    title: "Restauracija Farova",
    description: "Cena 5k sa polimerizacijom. Vraćanje fabričkog sjaja i dugotrajna zaštita sočiva.",
    hasWarranty: true,
    details: {
      intro: "Višestepeni proces restauracije koji vraća potpunu providnost i štiti far od budućeg oštećenja.",
      items: [
        { name: "Kompletna restauracija", price: "5.000 RSD", desc: "Brušenje, poliranje i polimerizacija za trajnu zaštitu. Uklanjamo žutilo, oksidaciju i ogrebotine." },
      ],
      warranty: "Garancija na trajnost polimerizacije i jasnoću fara.",
    },
  },
  {
    icon: Gauge,
    title: "Chip Tuning Stage 1",
    description: "Optimizacija performansi motora (150-300e u zavisnosti od starosti auta).",
    hasWarranty: true,
    details: {
      intro: "Optimizacija ECU softvera za veću snagu, bolji obrtni moment i manji potrošnju goriva.",
      items: [
        { name: "Stage 1 Remap", price: "150 - 300€", desc: "Cena zavisi od starosti i tipa motora. Povećanje snage do 30%, poboljšan odziv gasa i efikasnost." },
      ],
      warranty: "Garancija na softver. Mogućnost vraćanja na originalni softver u svakom trenutku.",
    },
  },
];

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[number] | null>(null);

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
              <Card
                data-testid={`card-service-${index}`}
                onClick={() => setSelectedService(service)}
                className="bg-card/40 border-white/5 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 group h-full backdrop-blur-xl p-8 relative overflow-hidden cursor-pointer active:scale-[0.98]"
              >
                {service.hasWarranty && (
                  <div className="absolute -top-2 -right-12 bg-primary/20 backdrop-blur-md border border-primary/30 px-12 py-2 rotate-45 z-20 flex items-center justify-center gap-2">
                    <Award className="w-3 h-3 text-primary animate-pulse" />
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Garancija</span>
                  </div>
                )}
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
                  <p className="text-primary/70 text-sm mt-4 font-medium group-hover:text-primary transition-colors">
                    Kliknite za detalje →
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-card border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
            >
              {/* Close Button */}
              <button
                data-testid="button-close-modal"
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all z-30"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start gap-5 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center shrink-0">
                    <selectedService.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                      {selectedService.title}
                    </h4>
                    <p className="text-gray-400 text-lg leading-relaxed">
                      {selectedService.details.intro}
                    </p>
                  </div>
                </div>

                {/* Service Items */}
                <div className="space-y-4 mb-8">
                  {selectedService.details.items.map((item, i) => (
                    <div
                      key={i}
                      className="bg-background/50 border border-white/5 rounded-2xl p-6 hover:border-primary/20 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="text-lg font-display font-bold text-white">{item.name}</h5>
                        <span className="text-primary font-display font-bold text-lg whitespace-nowrap ml-4">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Warranty Badge */}
                {selectedService.hasWarranty && (
                  <div className="flex items-start gap-3 bg-primary/10 border border-primary/20 rounded-2xl p-5 mb-8">
                    <Award className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h6 className="text-white font-display font-bold mb-1">Garancija</h6>
                      <p className="text-gray-300 text-sm">{selectedService.details.warranty}</p>
                    </div>
                  </div>
                )}

                {/* CTA */}
                <Button
                  onClick={() => {
                    setSelectedService(null);
                    setTimeout(() => {
                      document.querySelector("section.py-32.bg-background.border-t")?.scrollIntoView({ behavior: "smooth" });
                    }, 300);
                  }}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-2xl text-lg"
                >
                  Zakažite Termin
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}