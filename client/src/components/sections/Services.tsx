import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Eye, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Sparkles,
    title: "Duboko Poliranje",
    description: "Višestepeno brušenje i mašinsko poliranje za uklanjanje oksidacije i žutila sa površine fara.",
  },
  {
    icon: ShieldCheck,
    title: "UV Zaštita",
    description: "Nanošenje vrhunskog UV-otpornog premaza koji sprečava ponovno matiranje i oštećenja.",
  },
  {
    icon: Eye,
    title: "Optička Jasnoća",
    description: "Vraćanje do 100% originalne providnosti sočiva za maksimalnu vidljivost tokom noćne vožnje.",
  },
  {
    icon: Zap,
    title: "Keramički Premaz",
    description: "Napredni keramički sloj za hidrofobna svojstva i dugotrajnu otpornost na spoljne uticaje.",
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
            Precizne Usluge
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
              <Card className="bg-card/50 border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 group h-full backdrop-blur-md p-8">
                <CardHeader className="p-0 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-3xl text-white font-display mb-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <CardDescription className="text-gray-300 text-xl leading-relaxed">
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