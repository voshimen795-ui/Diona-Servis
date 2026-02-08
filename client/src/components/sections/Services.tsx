import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Eye, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Sparkles,
    title: "Deep Polishing",
    description: "Multi-stage wet sanding and compound polishing to remove oxidation and yellowing.",
  },
  {
    icon: ShieldCheck,
    title: "UV Protection",
    description: "Application of premium UV-resistant sealant to prevent future fading and damage.",
  },
  {
    icon: Eye,
    title: "Optical Clarity",
    description: "Restoring up to 100% of original lens transparency for maximum night visibility.",
  },
  {
    icon: Zap,
    title: "Ceramic Coating",
    description: "Advanced ceramic layer for hydrophobic properties and long-lasting durability.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-medium tracking-[0.2em] mb-3 text-sm uppercase">
            Our Expertise
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white">
            Precision Services
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="bg-card/50 border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group h-full backdrop-blur-sm">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl text-white font-display mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400 leading-relaxed">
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