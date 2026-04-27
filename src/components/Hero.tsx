import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Clock, Settings } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-brand-dark">
      <img
        src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=2000"
        alt="Mechanic working on a car"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
        referrerPolicy="no-referrer"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/20 text-brand-accent text-sm font-semibold tracking-wide uppercase border border-brand-primary/30">
              <ShieldCheck className="w-4 h-4" />
              Trusted Pembroke Mechanics
            </span>
            
            <h1 className="mt-8 text-6xl lg:text-8xl font-display leading-[0.9] text-white">
              Engineered for <br />
              <span className="italic text-brand-primary">Performance.</span>
            </h1>
            
            <p className="mt-8 text-lg text-gray-400 max-w-md leading-relaxed">
              Comprehensive automotive solutions from routine maintenance to advanced computer diagnostics. Your safety is our technical standard.
            </p>
            
            <div className="mt-12 flex flex-wrap gap-8 items-center">
              <a
                href="tel:613-281-2856"
                className="bg-brand-primary text-white px-10 py-5 font-bold uppercase tracking-[0.2em] text-xs hover:bg-red-700 transition-colors shadow-lg shadow-brand-primary/20"
              >
                Request Service
              </a>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Priority Booking</span>
                <span className="text-xl font-medium font-mono">(613) 735-6888</span>
              </div>
            </div>
            
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-8 border-t border-white/10 pt-8">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-brand-accent" />
                <span className="text-sm text-gray-400">Quick Turnaround</span>
              </div>
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-brand-accent" />
                <span className="text-sm text-gray-400">Certified Techs</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative gradient overlay */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-brand-primary to-brand-accent opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" />
      </div>
    </div>
  );
}
