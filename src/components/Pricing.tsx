import { motion } from 'motion/react';
import { Check, AlertCircle } from 'lucide-react';

const tiers = [
  {
    name: "Basic",
    target: "Motivated beginners on a budget.",
    price: "$199",
    period: "/mo",
    features: [
      "App access",
      "3x/week workout plan",
      "General nutrition guide",
      "Community support"
    ],
    cta: "Start Basic",
    popular: false
  },
  {
    name: "Premium Coaching",
    target: "Busy professionals needing accountability.",
    price: "$499",
    period: "/mo",
    features: [
      "Everything in Basic",
      "Custom Macros & Nutrition",
      "Weekly Video Check-ins",
      "24/7 WhatsApp Support",
      "Form correction & reviews"
    ],
    cta: "Join Premium",
    popular: true
  },
  {
    name: "VIP Elite Coaching",
    target: "High-net-worth clients wanting total hand-holding.",
    price: "$999",
    period: "/mo",
    features: [
      "Everything in Premium",
      "Bi-weekly Zoom Calls",
      "Custom Grocery Delivery Curation",
      "Daily Habit Tracking",
      "Mindset & Burnout Coaching"
    ],
    cta: "Apply for VIP",
    popular: false,
    scarcity: "⚠️ Only 2 spots left for this month"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white/5 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Invest in Your <span className="text-mint text-glow-mint">Highest-Performing Asset.</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Using the Decoy Effect and Scarcity to drive high-tier purchases.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {tiers.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative bg-charcoal p-10 rounded-3xl border border-white/10 flex flex-col h-full transition-all duration-500 ${t.popular ? 'lg:scale-110 lg:z-10 border-mint/50 shadow-[0_0_40px_rgba(0,255,157,0.1)]' : 'hover:scale-105'}`}
            >
              {t.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-mint text-charcoal px-6 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{t.name}</h3>
                <p className="text-white/50 text-sm">{t.target}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold">{t.price}</span>
                <span className="text-white/50">{t.period}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {t.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-mint mt-1 shrink-0" />
                    <span className="text-white/70">{f}</span>
                  </li>
                ))}
              </ul>

              {t.scarcity && (
                <div className="flex items-center gap-2 text-yellow-500 text-sm font-bold mb-6">
                  <AlertCircle className="w-4 h-4" />
                  <span>{t.scarcity}</span>
                </div>
              )}

              <a href="#book" className={`${t.popular ? 'mint-button' : 'ghost-button'} w-full text-center`}>
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
