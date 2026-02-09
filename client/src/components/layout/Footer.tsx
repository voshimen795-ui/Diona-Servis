import { motion } from "framer-motion";
import { Instagram, Mail } from "lucide-react";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

export function Footer() {
  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/dionaservisbg/", label: "Instagram" },
    { icon: TikTokIcon, href: "https://www.tiktok.com/@dionaservisbg", label: "TikTok" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  return (
    <footer className="bg-secondary/50 border-t border-white/5 py-16">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-3xl font-display font-bold tracking-[0.2em] text-white uppercase">
            Diona
          </div>
          
          <div className="text-gray-500 text-base font-medium">
            &copy; {new Date().getFullYear()} Diona Detailing. Sva prava zadržana.
          </div>

          <div className="flex space-x-6">
            {socialLinks.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="text-gray-400 hover:text-primary transition-all hover:scale-110"
                aria-label={social.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.2 }}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
