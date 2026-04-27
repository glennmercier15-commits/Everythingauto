import { Car } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-brand-dark text-gray-400 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="flex flex-col">
            <h1 className="text-3xl font-extrabold tracking-tighter uppercase italic text-white flex items-center mb-2">
              Everything <span className="text-brand-primary ml-2 border-l-4 border-brand-primary pl-2">Auto</span>
            </h1>
            <span className="text-[10px] uppercase tracking-[0.4em] text-gray-600">Precision Service — Pembroke, Ontario</span>
          </div>
          
          <div className="flex flex-col items-end">
            <div className="text-[10px] uppercase tracking-[0.5em] text-gray-600 mb-4">Copyright &copy; {currentYear} Everything Auto Repair</div>
            <div className="w-32 h-[1px] bg-brand-primary"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
