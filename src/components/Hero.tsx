import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Transform Your Body & Mind <span className="text-mint">Without Extreme Diets.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-xl">
            Personalized, science-backed coaching for busy professionals who want real results—in just 3 hours a week.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              <span className="text-sm font-medium">NASM Certified</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              <span className="text-sm font-medium">Featured in Men's Health</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              <span className="text-sm font-medium">500+ Lives Transformed</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#ai-generator" className="mint-button text-center">
              Try the AI Planner
            </a>
            <a href="#book" className="ghost-button text-center">
              Book Consultation
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img 
              src="https://picsum.photos/seed/coach/800/1000" 
              alt="Coach making eye contact" 
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-mint/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-mint/10 blur-3xl rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
