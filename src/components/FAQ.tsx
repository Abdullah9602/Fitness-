import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Do I need a fully equipped gym?",
    answer: "Not at all. Whether you have a full gym, a pair of dumbbells, or just your living room floor, your plan is built around what you have access to."
  },
  {
    question: "How fast will I see results?",
    answer: "You will feel a difference in your energy and sleep in 7-14 days. You will see visual changes in your body within 4 weeks."
  },
  {
    question: "I'm a complete beginner. Is this too advanced?",
    answer: "This is perfect for you. Starting with 1-on-1 coaching prevents you from building bad habits and risking injury. We start exactly at your current fitness level."
  },
  {
    question: "What if I travel frequently for work?",
    answer: "I specialize in travel-friendly fitness. We'll design routines you can do in hotel gyms or even your room, and I'll teach you how to navigate restaurant menus anywhere in the world."
  },
  {
    question: "How much time do I realistically need?",
    answer: "My system is engineered for busy professionals. Most of my clients get incredible results with just 3 hours of focused training per week."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  return (
    <section id="faq" className="py-24 bg-charcoal scroll-mt-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Got Questions? <span className="text-mint">We’ve Got Answers.</span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Destroying objections before they jump on a sales call.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden"
            >
              <button 
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-8 text-left transition-all duration-300 hover:bg-white/10"
              >
                <span className="text-xl font-bold">{faq.question}</span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${activeIndex === i ? 'bg-mint text-charcoal rotate-180' : 'bg-white/10 text-white'}`}>
                  <ChevronDown className="w-6 h-6" />
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-8 pt-0 text-white/60 text-lg leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
