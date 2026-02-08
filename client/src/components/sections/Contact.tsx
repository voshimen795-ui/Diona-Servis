import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-primary font-medium tracking-[0.2em] mb-4 text-sm uppercase">
            Kontaktirajte Nas
          </h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold text-white">
            Vreme je za Sjaj?
          </h3>
        </div>

        <div className="bg-card border border-white/5 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-150" />
          
          <form className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-widest ml-1">Ime i Prezime</label>
                <Input placeholder="Marko Marković" className="bg-background/50 border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 h-14 text-lg rounded-xl" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-widest ml-1">Email Adresa</label>
                <Input type="email" placeholder="marko@email.com" className="bg-background/50 border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 h-14 text-lg rounded-xl" />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-widest ml-1">Vaša Poruka</label>
              <Textarea 
                placeholder="Opišite vaše vozilo i željenu uslugu..." 
                className="bg-background/50 border-white/10 text-white placeholder:text-gray-700 focus:border-primary/50 min-h-[160px] text-lg rounded-xl" 
              />
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-8 rounded-2xl text-xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(var(--primary),0.4)] hover:scale-[1.01]">
              Pošaljite Upit
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}