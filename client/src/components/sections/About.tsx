import { motion } from "framer-motion";
import { Check } from "lucide-react";
import serviceImg from "@/assets/polishing-service.png";

const features = [
  "Profesionalna Oprema",
  "Iskusni Tehničari",
  "Garancija na Jasnoću",
  "Mobilna Usluga"
];

export function About() {
  return (
    <section id="about" className="py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              <img 
                src={serviceImg} 
                alt="Detailed polishing work" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/30 rounded-full blur-3xl opacity-50" />
          </motion.div>

          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
              O Brendu Diona
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              Vraćamo Sjaj, <br/>Čuvamo Bezbednost
            </h3>
            <p className="text-gray-300 text-xl mb-10 leading-relaxed font-light">
              U Dioni verujemo da vaš automobil zaslužuje vrhunsku negu. 
              Zamućeni farovi nisu samo estetski problem; oni drastično smanjuju vidljivost noću. 
              Naš proces restauracije uklanja godine oksidacije, otkrivajući kristalno čisto sočivo.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex items-center space-x-4 group"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 group-hover:scale-110 transition-all duration-300">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-gray-200 font-medium text-lg">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
