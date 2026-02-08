import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section className="py-24 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-primary font-medium tracking-[0.2em] mb-3 text-sm uppercase">
            Get in Touch
          </h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-white">
            Ready to Shine?
          </h3>
        </div>

        <div className="bg-card border border-white/5 rounded-2xl p-8 md:p-12 shadow-2xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Name</label>
                <Input placeholder="John Doe" className="bg-background/50 border-white/10 text-white placeholder:text-gray-600 focus:border-primary/50" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Email</label>
                <Input type="email" placeholder="john@example.com" className="bg-background/50 border-white/10 text-white placeholder:text-gray-600 focus:border-primary/50" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Message</label>
              <Textarea 
                placeholder="Tell us about your vehicle..." 
                className="bg-background/50 border-white/10 text-white placeholder:text-gray-600 focus:border-primary/50 min-h-[120px]" 
              />
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-xl text-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.3)]">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}