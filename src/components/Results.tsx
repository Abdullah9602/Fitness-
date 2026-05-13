import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const cases = [
  {
    name: "David, 38",
    metrics: "Lost 24 lbs of fat, gained 5 lbs of muscle in 16 weeks.",
    before: "https://picsum.photos/seed/before1/800/800?grayscale",
    after: "https://picsum.photos/seed/after1/800/800"
  },
  {
    name: "Elena, 29",
    metrics: "Eliminated chronic back pain, dropped 2 dress sizes, improved sleep score by 40%.",
    before: "https://picsum.photos/seed/before2/800/800?grayscale",
    after: "https://picsum.photos/seed/after2/800/800"
  }
];

export default function Results() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);

  const next = () => setCurrentIndex((prev) => (prev + 1) % cases.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length);

  return (
    <section id="results" className="py-24 bg-charcoal scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Real People. <span className="text-mint">Real Results.</span> Zero Excuses.
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Visual proof is undeniable.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative group">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            >
              {/* After Image */}
              <img 
                src={cases[currentIndex].after} 
                alt="After" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Before Image with Clip Path */}
              <div 
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img 
                  src={cases[currentIndex].before} 
                  alt="Before" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Slider Handle */}
              <div 
                className="absolute inset-y-0 w-1 bg-mint shadow-[0_0_10px_var(--color-mint-glow)] cursor-col-resize z-20"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-mint rounded-full flex items-center justify-center shadow-xl">
                  <div className="flex gap-1">
                    <ChevronLeft className="w-4 h-4 text-charcoal" />
                    <ChevronRight className="w-4 h-4 text-charcoal" />
                  </div>
                </div>
              </div>

              {/* Invisible Input for Slider Control */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-30"
              />

              {/* Labels */}
              <div className="absolute bottom-6 left-6 bg-charcoal/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-sm font-bold z-40">
                BEFORE
              </div>
              <div className="absolute bottom-6 right-6 bg-mint text-charcoal px-4 py-2 rounded-lg text-sm font-bold z-40">
                AFTER
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <button 
            onClick={prev}
            className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-mint hover:text-charcoal rounded-full flex items-center justify-center transition-all duration-300 z-40"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={next}
            className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-mint hover:text-charcoal rounded-full flex items-center justify-center transition-all duration-300 z-40"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4">{cases[currentIndex].name}</h3>
          <p className="text-xl text-white/60 mb-12">{cases[currentIndex].metrics}</p>
          
          <div className="bg-white/5 p-12 rounded-3xl border border-white/10">
            <h4 className="text-2xl font-bold mb-6 italic">Don't wait to become our next success story.</h4>
            <a href="#book" className="mint-button">
              Start Your Transformation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
