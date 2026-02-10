import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Loader2 } from "lucide-react";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
            Kontaktirajte Nas
          </h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold text-white">
            Vreme je za Sjaj?
          </h3>
        </motion.div>

        <motion.div
          className="bg-card border border-white/5 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden group"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-150" />
          
          {status === "success" ? (
            <motion.div
              className="text-center py-16 relative z-10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
              <h4 className="text-3xl font-display font-bold text-white mb-4">Hvala Vam!</h4>
              <p className="text-gray-400 text-lg mb-8">Vaš upit je uspešno poslat. Javićemo Vam se u najkraćem roku.</p>
              <Button
                onClick={() => setStatus("idle")}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 rounded-full px-8"
              >
                Pošaljite Novi Upit
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-widest ml-1">Ime i Prezime</label>
                  <Input
                    data-testid="input-name"
                    placeholder="Marko Marković"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="bg-background/50 border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 h-14 text-lg rounded-xl"
                  />
                </motion.div>
                <motion.div
                  className="space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-widest ml-1">Email Adresa</label>
                  <Input
                    data-testid="input-email"
                    type="email"
                    placeholder="marko@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-background/50 border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 h-14 text-lg rounded-xl"
                  />
                </motion.div>
              </div>
              
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <label className="text-xs font-medium text-gray-500 uppercase tracking-widest ml-1">Vaša Poruka</label>
                <Textarea
                  data-testid="input-message"
                  placeholder="Opišite vaše vozilo i željenu uslugu..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="bg-background/50 border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 min-h-[160px] text-lg rounded-xl"
                />
              </motion.div>

              {status === "error" && (
                <p className="text-red-400 text-sm">Došlo je do greške. Pokušajte ponovo.</p>
              )}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Button
                  data-testid="button-submit"
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-8 rounded-2xl text-xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(var(--primary),0.4)] hover:scale-[1.01] disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-3">
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Slanje...
                    </span>
                  ) : (
                    "Pošaljite Upit"
                  )}
                </Button>
                <p className="text-center text-gray-400 text-base mt-4">
                  ili nas pozovite{" "}
                  <a href="tel:+3811111111" className="text-primary font-semibold hover:underline">
                    +381 1111111
                  </a>
                </p>
              </motion.div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
