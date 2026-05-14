import { motion } from 'motion/react';
import { UserCheck, Smartphone, Utensils, Brain, Sparkles } from 'lucide-react';

const services = [
  {
    icon: UserCheck,
    title: "1-on-1 Coaching",
    benefit: "Stop guessing. Get a custom roadmap tailored to your body, injuries, and hectic schedule.",
    cta: "Apply for 1-on-1",
    href: "#book"
  },
  {
    icon: Sparkles,
    title: "AI Coaching Tools",
    benefit: "Scale your coaching with our proprietary AI that generates periodized plans for your clients in seconds.",
    cta: "Try the Generator",
    href: "#ai-generator"
  },
  {
    icon: Utensils,
    title: "Nutrition Guidance",
    benefit: "Eat what you love. Learn simple macro-balancing for sustainable fat loss—no Tupperware tilapia required.",
    cta: "Get Nutrition Help",
    href: "#book"
  },
  {
    icon: Brain,
    title: "Mental Wellness Coaching",
    benefit: "Beat burnout. Integrated stress management, sleep optimization, and habit coaching to fix your routine.",
    cta: "Optimize My Mind",
    href: "#book"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-charcoal scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            High-Performance Coaching <span className="text-mint">Built For Your Life.</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Addressing specific goals through feature-to-benefit mapping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group bg-white/5 p-10 rounded-3xl border border-white/10 hover:border-mint/30 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-mint/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-mint transition-colors duration-300">
                <s.icon className="w-8 h-8 text-mint group-hover:text-charcoal transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-white/60 mb-8 leading-relaxed">
                {s.benefit}
              </p>
              <a href={s.href} className="text-mint font-bold flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                {s.cta} <span>&rarr;</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
