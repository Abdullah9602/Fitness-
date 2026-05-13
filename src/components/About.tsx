import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 bg-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img 
              src="https://picsum.photos/seed/coach-lifestyle/800/800" 
              alt="Coach lifestyle" 
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-mint/20 blur-3xl rounded-full" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8">
            I Know What <span className="text-mint">Burnout Feels Like.</span>
          </h2>
          <p className="text-xl text-white/80 mb-8 leading-relaxed italic">
            "Five years ago, I was working 60-hour weeks, surviving on caffeine, and watching my health deteriorate. I know what it’s like to feel like you have no time to take care of yourself."
          </p>
          <p className="text-lg text-white/60 mb-10 leading-relaxed">
            That’s why I became an online fitness coach. I engineered a system specifically for busy people to lose weight, build muscle, and reclaim their mental clarity without living in the gym.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-mint" />
              <span className="text-lg font-medium">10+ Years Experience</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-mint" />
              <span className="text-lg font-medium">Certified Master Trainer</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-mint" />
              <span className="text-lg font-medium">Metabolic Specialist</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-mint" />
              <span className="text-lg font-medium">ACE/NASM Certified</span>
            </div>
          </div>

          <a href="#book" className="ghost-button inline-block text-center">
            Read My Full Story
          </a>
        </motion.div>
      </div>
    </section>
  );
}
