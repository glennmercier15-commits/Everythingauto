import { motion } from 'motion/react';
import { Users, Target, History } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-brand-surface overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center mb-24">
          <div className="lg:col-span-6">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-primary font-bold mb-6 italic">Engineering Heritage</h3>
            <h2 className="text-5xl font-display text-white mb-8 italic">Precision & Integrity.</h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Serving the Pembroke community since 2008, Everything Auto has established a standard for technical excellence in automotive repair. Our facility is engineered for performance, ensuring your vehicle remains operational and safe.
            </p>
            
            <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/10">
              <div>
                <div className="text-5xl font-display italic text-white leading-none">15+</div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mt-4 font-bold">Years Professional Integrity</div>
              </div>
              <div>
                <div className="text-5xl font-display italic text-white leading-none">100%</div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mt-4 font-bold">Licensed Technicians</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="p-12 border-[12px] border-brand-dark bg-brand-dark/50">
              <img 
                src="https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?auto=format&fit=crop&q=80&w=1200" 
                alt="Garage mechanic" 
                className="grayscale hover:grayscale-0 transition-all duration-700 opacity-60 hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-0 right-0 w-32 h-32 border-r-4 border-t-4 border-brand-primary -m-4" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 pt-24 border-t border-white/10">
          <div className="flex flex-col gap-4">
            <History className="w-8 h-8 text-brand-primary" />
            <h3 className="text-2xl font-display text-white italic">Our History</h3>
            <p className="text-gray-400">Everything Auto began with a vision to provide Pembroke with reliable, high-quality automotive care. From humble beginnings to our current full-service facility, our commitment to quality has never wavered.</p>
          </div>
          <div className="flex flex-col gap-4">
            <Target className="w-8 h-8 text-brand-primary" />
            <h3 className="text-2xl font-display text-white italic">Our Mission</h3>
            <p className="text-gray-400">To maintain the safety and reliability of our community's vehicles through expert knowledge, transparent service, and a steadfast dedication to mechanical precision.</p>
          </div>
          <div className="flex flex-col gap-4">
            <Users className="w-8 h-8 text-brand-primary" />
            <h3 className="text-2xl font-display text-white italic">Our Team</h3>
            <p className="text-gray-400">Our team comprises certified automotive technicians specialized in light trucks and all car makes. We value continuous training to keep up with modern automotive advancements.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
