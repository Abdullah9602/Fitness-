import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Phone, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function StickyElements() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp Widget */}
      <motion.a 
        href="https://wa.me/yournumber" 
        target="_blank" 
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(37,211,102,0.4)]"
      >
        <MessageCircle className="w-8 h-8 fill-white text-[#25D366]" />
        <div className="absolute -top-12 -left-32 bg-white text-charcoal px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
          Got questions? Chat with me directly!
        </div>
      </motion.a>

      {/* Sticky Bottom Mobile Bar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-0 left-0 right-0 z-[60] md:hidden bg-charcoal/80 backdrop-blur-xl border-t border-white/10 p-4"
          >
            <div className="flex gap-4">
              <a href="#book" className="flex-1 mint-button flex items-center justify-center gap-2 py-4">
                <Calendar className="w-5 h-5" />
                Book Free Call
              </a>
              <a href="tel:+15550000000" className="w-16 h-16 ghost-button flex items-center justify-center p-0">
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
