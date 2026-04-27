import { motion } from 'motion/react';
import { Car, Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-1">
            <h1 className="text-2xl font-extrabold tracking-tighter uppercase italic text-white flex items-center">
              Everything <span className="text-brand-primary ml-2 border-l-4 border-brand-primary pl-2">Auto</span>
            </h1>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.3em]">
            <a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
            <div className="h-4 w-px bg-white/10" />
            <a 
              href="tel:613-281-2856" 
              className="text-brand-primary hover:text-white transition-colors font-mono tracking-normal"
            >
              (613) 281-2856
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-brand-primary"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 py-6 flex flex-col gap-4"
        >
          <a href="#services" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-900">Services</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-900">About</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-900">Contact</a>
          <a href="tel:613-281-2856" className="flex items-center gap-2 text-brand-primary font-bold pt-4 border-t border-gray-100">
            <Phone className="w-5 h-5" />
            <span>(613) 281-2856</span>
          </a>
        </motion.div>
      )}
    </nav>
  );
}
