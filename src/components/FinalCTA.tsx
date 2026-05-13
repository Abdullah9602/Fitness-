import { motion } from 'motion/react';
import { Calendar, Clock, ShieldCheck } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="book" className="relative py-32 bg-charcoal overflow-hidden scroll-mt-24">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/gym-cinematic/1920/1080?blur=10" 
          alt="Gym background" 
          className="w-full h-full object-cover opacity-20 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight">
              Stop saying <span className="text-mint text-glow-mint italic">"I'll start on Monday."</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/70 mb-12 leading-relaxed">
              Every day you wait is another day feeling exhausted, stressed, and uncomfortable in your own skin. You deserve to feel incredible. Take the first step—it's completely free.
            </p>
            
            <div className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 mb-12">
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-10">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-mint" />
                  <span className="text-lg font-bold">15-Min Strategy Call</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-mint" />
                  <span className="text-lg font-bold">Choose Your Time</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-mint" />
                  <span className="text-lg font-bold">No Pressure, Just Value</span>
                </div>
              </div>

              <div className="bg-white/10 rounded-2xl p-12 border border-white/10 text-center">
                <h3 className="text-2xl font-bold mb-6">Choose your time below.</h3>
                <div className="w-full h-64 bg-charcoal/50 rounded-xl border border-dashed border-white/20 flex flex-col items-center justify-center gap-4">
                  <Calendar className="w-12 h-12 text-white/20" />
                  <p className="text-white/40 font-medium italic">[ Calendly Widget Embedded Here ]</p>
                </div>
                <button className="mint-button w-full mt-8">
                  Book Your Free Call Now
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-yellow-500 font-bold">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
              <p>I only take 5 new consultation calls per week to ensure quality.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
