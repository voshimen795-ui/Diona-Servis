import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Loader2, Upload, X, ImageIcon } from "lucide-react";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Slika je prevelika. Maksimalna veličina je 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setImage(base64);
      setImagePreview(base64);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, image }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setImage(null);
      setImagePreview(null);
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

              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.55, duration: 0.5 }}
              >
                <label className="text-xs font-medium text-gray-500 uppercase tracking-widest ml-1">Slika Saobraćajne (opciono)</label>
                
                {imagePreview ? (
                  <div className="relative inline-block">
                    <img
                      src={imagePreview}
                      alt="Priložena slika saobraćajne"
                      className="max-h-48 rounded-xl border border-white/10 object-contain"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-red-500/90 text-white flex items-center justify-center hover:bg-red-500 transition-colors"
                      data-testid="button-remove-image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-3 py-8 px-4 border-2 border-dashed border-white/10 hover:border-primary/40 rounded-xl bg-background/30 cursor-pointer transition-colors group/upload"
                    data-testid="upload-area"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover/upload:bg-primary/20 transition-colors">
                      <ImageIcon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="text-gray-300 text-sm font-medium">Kliknite da priložite sliku</p>
                      <p className="text-gray-600 text-xs mt-1">JPG, PNG do 5MB</p>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                  data-testid="input-image"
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
                  <a href="tel:+381 65 3725203 " className="text-primary font-semibold hover:underline">
                    +381 65 3725203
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
