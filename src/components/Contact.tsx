import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-brand-dark text-white overflow-hidden relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-primary font-bold mb-6 italic">Base Operations</h3>
            <h2 className="text-5xl font-display mb-10">Connect with Precision.</h2>
            
            <div className="space-y-12 mb-16">
              <section>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold mb-4">Garage Location</h4>
                <p className="text-xl text-gray-300 font-medium">122 Pembroke St W<br />Pembroke, ON K8A 5M8</p>
              </section>

              <section>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold mb-4">Operations Schedule</h4>
                <div className="grid grid-cols-2 gap-y-3 text-sm font-mono text-gray-400 max-w-xs">
                  <span>Mon — Fri</span><span className="text-right text-white">08:00 — 17:00</span>
                  <span>Sat — Sun</span><span className="text-right">OFF-LINE</span>
                </div>
              </section>
            </div>
          </div>

          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-brand-surface p-10 lg:p-16 border border-white/10"
            >
              <h3 className="text-2xl font-display mb-8">System Inquiry</h3>
              <form className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-3">Operator Name</label>
                    <input type="text" className="w-full px-0 py-2 bg-transparent border-b border-white/10 focus:border-brand-primary focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-3">Priority Contact</label>
                    <input type="tel" className="w-full px-0 py-2 bg-transparent border-b border-white/10 focus:border-brand-primary focus:outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-3">Diagnostic Request</label>
                  <textarea rows={4} className="w-full px-0 py-2 bg-transparent border-b border-white/10 focus:border-brand-primary focus:outline-none transition-colors resize-none"></textarea>
                </div>
                <button className="w-full py-5 bg-brand-primary text-white font-bold uppercase tracking-[0.3em] text-xs hover:bg-red-700 transition-colors shadow-lg shadow-brand-primary/20">
                  Execute Submission
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
