import { motion } from 'motion/react';
import { 
  Wrench, 
  Settings2, 
  Activity, 
  ShieldAlert, 
  Fuel, 
  Gauge 
} from 'lucide-react';

const services = [
  {
    title: "Safety Inspections",
    description: "Comprehensive vehicle inspections to ensure your car or light truck meets all safety standards.",
    icon: ShieldAlert,
    imageUrl: "https://images.unsplash.com/photo-1517524008410-b44c6659bc9d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Brake Systems",
    description: "Expert brake pad replacement, rotors, and fluid services to keep your stopping power at its peak.",
    icon: Activity,
    imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Transmission Service",
    description: "Major and minor transmission work, from performance diagnostics to full system repairs.",
    icon: Settings2,
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Engine Diagnostics",
    description: "Professional diagnostics using modern equipment to pinpoint and fix performance issues.",
    icon: Gauge,
    imageUrl: "https://images.unsplash.com/photo-1487754164639-67af63b5b671?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Routine Maintenance",
    description: "Oil changes, filter replacements, and scheduled maintenance to extend your vehicle's life.",
    icon: Wrench,
    imageUrl: "https://images.unsplash.com/photo-1517524204709-440d440ad88d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Exhaust & Emissions",
    description: "Complete exhaust system repairs and emissions testing for cleaner, quieter driving.",
    icon: Fuel,
    imageUrl: "https://images.unsplash.com/photo-1619642751034-7db7198a9667?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-brand-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-brand-primary font-bold mb-6 italic">Precision Solutions</h3>
            <h2 className="text-5xl font-display text-white mb-8">The Service Hub</h2>
            <p className="text-gray-400 text-lg mb-12">
              From high-performance transmission tuning to advanced safety inspections, we deliver technical excellence for every vehicle.
            </p>
            <div className="bg-white/5 p-8 border border-white/10 rounded-sm">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold mb-6">Real-time Capability</h4>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-green-500 font-bold">Licensed Technicians on site</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group flex justify-between items-center bg-brand-surface/50 p-6 border-b border-white/5 service-card-hover"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-1 italic">Optimization 0{index + 1}</span>
                  <h3 className="text-xl text-white group-hover:text-brand-primary transition-colors">{service.title}</h3>
                </div>
                <div className="text-brand-primary/30 text-2xl font-mono">●</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}
