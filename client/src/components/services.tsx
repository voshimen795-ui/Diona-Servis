import { Shield, Sparkles, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

const services = [
  {
    title: "Headlight Restoration",
    description: "Multi-stage wet sanding and polishing to remove oxidation and yellowing.",
    icon: Sparkles,
    price: "From $80",
  },
  {
    title: "UV Protection Coating",
    description: "Application of premium UV sealant to prevent future fading and damage.",
    icon: Shield,
    price: "Included",
  },
  {
    title: "Ceramic Sealant",
    description: "Optional high-grade ceramic coating for long-lasting hydrophobic protection.",
    icon: CheckCircle2,
    price: "+$40",
  },
  {
    title: "Express Service",
    description: "Most jobs completed within 1-2 hours at your convenience.",
    icon: Clock,
    price: "On-site",
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container px-4 md:px-6">
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Our Expertise</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card/50 border-white/5 backdrop-blur-sm h-full hover:bg-card/80 transition-colors group duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4 text-muted-foreground/80">
                    {service.description}
                  </CardDescription>
                  <p className="font-display font-semibold text-primary">{service.price}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
