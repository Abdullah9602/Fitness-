import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function LeadCapture() {
  return (
    <section className="py-24 bg-mint text-charcoal relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-charcoal/10">
            <img 
              src="https://picsum.photos/seed/pdf-guide/800/1000" 
              alt="Free Guide PDF" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-charcoal/10 blur-3xl rounded-full" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Not ready to commit? <span className="underline decoration-charcoal/30">Steal my exact framework.</span>
          </h2>
          <p className="text-xl text-charcoal/70 mb-10 font-medium">
            Download the "15-Minute Busy Professional Workout & Meal Prep Guide" for FREE.
          </p>
          
          <form className="space-y-6 bg-charcoal/5 p-10 rounded-3xl border border-charcoal/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider opacity-60">First Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/20 border-2 border-charcoal/10 rounded-xl px-6 py-4 focus:border-charcoal focus:outline-none transition-all duration-300 placeholder:text-charcoal/40"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider opacity-60">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-white/20 border-2 border-charcoal/10 rounded-xl px-6 py-4 focus:border-charcoal focus:outline-none transition-all duration-300 placeholder:text-charcoal/40"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider opacity-60">Primary Goal</label>
              <select className="w-full bg-white/20 border-2 border-charcoal/10 rounded-xl px-6 py-4 focus:border-charcoal focus:outline-none transition-all duration-300 appearance-none cursor-pointer">
                <option>Weight Loss</option>
                <option>Muscle Gain</option>
                <option>Mental Energy</option>
                <option>General Health</option>
              </select>
            </div>

            <button className="w-full bg-charcoal text-mint font-bold px-8 py-5 rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 shadow-xl">
              Send My Free Guide 📩
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
