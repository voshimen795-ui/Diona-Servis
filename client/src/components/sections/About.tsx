import { motion } from "framer-motion";
import { Check } from "lucide-react";
import serviceImg from "@/assets/polishing-service.png";

const features = [
  "Professional Grade Equipment",
  "Experienced Technicians",
  "1-Year Clarity Warranty",
  "Mobile Service Available"
];

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              <img 
                src={serviceImg} 
                alt="Detailed polishing work" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </motion.div>

          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
              About Diona
            </h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Restoring Excellence, <br/>One Light at a Time
            </h3>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
              At Diona, we believe that your car deserves to look its best and keep you safe. 
              Cloudy headlights aren't just an eyesore; they significantly reduce night-time visibility. 
              Our specialized restoration process removes years of oxidation, revealing the crystal-clear lens underneath.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-gray-300 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}