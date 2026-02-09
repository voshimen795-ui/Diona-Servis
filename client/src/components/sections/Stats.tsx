import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Headphones, Clock, Users, Star } from "lucide-react";

const stats = [
  { icon: Headphones, value: 500, suffix: "+", label: "Restauriranih Farova" },
  { icon: Clock, value: 8, suffix: "+", label: "Godina Iskustva" },
  { icon: Users, value: 1000, suffix: "+", label: "Zadovoljnih Klijenata" },
  { icon: Star, value: 100, suffix: "%", label: "Garancija Kvaliteta" },
];

function AnimatedCounter({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), target);
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="text-5xl md:text-6xl font-display font-bold text-white tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.03] via-transparent to-primary/[0.03]" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="text-center group"
              data-testid={`stat-${index}`}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} inView={isInView} />
              <p className="text-gray-400 text-sm md:text-base mt-2 font-medium tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
