import { motion, useScroll, useSpring } from 'motion/react';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Results from './components/Results';
import Pricing from './components/Pricing';
import LeadCapture from './components/LeadCapture';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import StickyElements from './components/StickyElements';
import AIWorkoutSection from './components/AIWorkoutSection';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-charcoal/80 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-mint rounded-lg flex items-center justify-center font-black text-charcoal text-xl">
            E
          </div>
          <span className="text-xl font-extrabold tracking-tighter uppercase">Elite Fitness</span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-widest">
          <a href="#services" className="hover:text-mint transition-colors">Services</a>
          <a href="#ai-generator" className="flex items-center gap-1.5 text-mint hover:text-white transition-colors">
            <Sparkles className="w-4 h-4" />
            AI Planner
          </a>
          <a href="#results" className="hover:text-mint transition-colors">Results</a>
          <a href="#pricing" className="hover:text-mint transition-colors">Pricing</a>
          <a href="#book" className="bg-mint text-charcoal px-6 py-2 rounded-full hover:bg-mint-dark transition-all duration-300">
            Book Call
          </a>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-charcoal border-b border-white/10 p-6 flex flex-col gap-6 font-bold text-lg text-center"
        >
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#ai-generator" onClick={() => setIsOpen(false)} className="text-mint flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5" />
            AI Planner
          </a>
          <a href="#results" onClick={() => setIsOpen(false)}>Results</a>
          <a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a>
          <a href="#book" onClick={() => setIsOpen(false)} className="mint-button w-full">Book Call</a>
        </motion.div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="py-20 bg-charcoal border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-mint rounded-lg flex items-center justify-center font-black text-charcoal text-xl">
                E
              </div>
              <span className="text-xl font-extrabold tracking-tighter uppercase">Elite Fitness</span>
            </div>
            <p className="text-white/50 text-lg max-w-md leading-relaxed">
              Achieve sustainable weight loss, muscle gain, & mental wellness without extreme diets. Personalized online fitness coaching for busy professionals.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/50 font-medium">
              <li><a href="#services" className="hover:text-mint transition-colors">Services</a></li>
              <li><a href="#results" className="hover:text-mint transition-colors">Results</a></li>
              <li><a href="#pricing" className="hover:text-mint transition-colors">Pricing</a></li>
              <li><a href="#faq" className="hover:text-mint transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-white/50 font-medium">
              <li>coach@elitefitness.com</li>
              <li>+1 (555) 000-0000</li>
              <li>WhatsApp: +1 (555) 000-0000</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-white/30 text-sm font-medium">
          <p>© 2026 Elite Fitness Coaching. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-mint z-[110] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <SocialProof />
        <AIWorkoutSection />
        <Services />
        <Process />
        <About />
        <Results />
        <Pricing />
        <LeadCapture />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <StickyElements />
    </div>
  );
}
