import { motion } from 'motion/react';
import { Phone, FileText, RefreshCw, Activity, Heart } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    title: "Step 1: The Clarity Call",
    description: "We uncover your goals, roadblocks, and schedule. No pressure, just strategy."
  },
  {
    icon: FileText,
    title: "Step 2: Your Blueprint",
    description: "You receive a 100% custom training and nutrition plan designed around your lifestyle."
  },
  {
    icon: RefreshCw,
    title: "Step 3: Weekly Optimization",
    description: "Check-ins, form-reviews, and adjustments. If you hit a wall, we pivot immediately."
  },
  {
    icon: Activity,
    title: "Step 4: Habit Tracking",
    description: "We integrate simple daily metrics to ensure you're sleeping, eating, and recovering properly."
  },
  {
    icon: Heart,
    title: "Step 5: The Transformation",
    description: "You look better, feel unstoppable, and have the knowledge to maintain it for life."
  }
];

export default function Process() {
  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            The <span className="text-mint">"Zero-Overwhelm"</span> Framework.
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Logical breakdown to eliminate the fear of "this is too hard."
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 hidden md:block" />
          
          {steps.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex flex-col md:flex-row items-center gap-12 mb-20 last:mb-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 text-center md:text-left">
                <div className={`flex flex-col ${i % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'}`}>
                  <h3 className="text-2xl font-bold mb-4 text-mint">{s.title}</h3>
                  <p className="text-white/60 text-lg leading-relaxed max-w-md">
                    {s.description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 w-16 h-16 bg-mint rounded-full flex items-center justify-center shadow-[0_0_20px_var(--color-mint-glow)]">
                <s.icon className="w-8 h-8 text-charcoal" />
              </div>

              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-20">
          <a href="#book" className="mint-button">
            Start Step 1 Today
          </a>
        </div>
      </div>
    </section>
  );
}
