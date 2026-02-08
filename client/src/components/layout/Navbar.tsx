import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Custom TikTok Icon as it's not in Lucide by default
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Usluge", href: "#services" },
    { name: "Galerija", href: "/galerija", isPage: true },
    { name: "O nama", href: "#about" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/dionaservisbg/", label: "Instagram" },
    { icon: TikTokIcon, href: "https://www.tiktok.com/@dionaservisbg", label: "TikTok" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-white/10 py-4"
          : "bg-transparent py-7"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/">
            <a className="text-3xl font-display font-bold tracking-widest text-white uppercase hover:opacity-80 transition-opacity">
              Diona
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 border border-white/10 rounded-full px-1.5 py-1.5 bg-white/[0.03] backdrop-blur-sm">
            {navLinks.map((link) =>
              'isPage' in link && link.isPage ? (
                <Link key={link.name} href={link.href}>
                  <a className="px-6 py-2.5 text-base font-display font-semibold text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all tracking-wide">
                    {link.name}
                  </a>
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-6 py-2.5 text-base font-display font-semibold text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all tracking-wide"
                >
                  {link.name}
                </a>
              )
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-3 border border-white/10 rounded-full px-5 py-2.5 bg-white/[0.03] backdrop-blur-sm">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-gray-400 hover:text-primary transition-colors group"
                aria-label={social.label}
              >
                <social.icon className="w-[22px] h-[22px] transition-transform group-hover:scale-110" />
              </a>
            ))}
          </div>
          <a href="#contact">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-9 py-5 font-display font-bold shadow-lg shadow-primary/20 border border-primary/30 text-base">
              Kontakt
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col space-y-6 animate-in slide-in-from-top-5">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) =>
              'isPage' in link && link.isPage ? (
                <Link key={link.name} href={link.href}>
                  <a
                    className="text-xl font-display font-bold text-gray-200 hover:text-primary transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xl font-display font-bold text-gray-200 hover:text-primary transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              )
            )}
          </div>
          
          <div className="flex items-center gap-6 py-2 border-t border-white/5 pt-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-gray-400"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>

          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 text-lg font-bold">
              Kontakt
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
}