export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-white/5 py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-3xl font-display font-bold tracking-[0.2em] text-white uppercase">
            Diona
          </div>
          
          <div className="text-gray-500 text-base">
            &copy; {new Date().getFullYear()} Diona Detailing. Sva prava zadržana.
          </div>

          <div className="flex space-x-8">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors text-lg">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors text-lg">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors text-lg">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}