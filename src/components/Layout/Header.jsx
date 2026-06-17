import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { Menu, X, Activity } from 'lucide-react';

export default function Header() {
  const { openBooking } = useBooking();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Workouts', href: '#workouts' },
    { label: 'Disciplines', href: '#disciplines' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' }
  ];

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        className={`fixed left-0 right-0 mx-auto z-50 w-[calc(100%-2rem)] max-w-7xl rounded-full border border-white/10 px-6 py-3.5 flex items-center justify-between transition-all duration-500 ${
          isScrolled 
            ? 'top-4 bg-background-primary/80 backdrop-blur-xl shadow-glass-shadow py-2.5 border-white/15'
            : 'top-6 bg-background-primary/40 backdrop-blur-md shadow-none'
        }`}
      >
        {/* Logo */}
        <div className="flex-1 flex items-center justify-start">
          <a href="#" className="flex items-center space-x-2.5 group">
            <span className="font-heading font-black text-xl tracking-tighter text-white uppercase group-hover:text-volt-green transition-colors">
              VOLT<span className="text-volt-green font-light group-hover:text-white transition-colors">FIT</span>
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-orange-red animate-ping" />
          </a>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center space-x-8 font-heading text-xs font-bold tracking-widest uppercase">
          {navLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href} 
              className="text-text-muted hover:text-white transition-colors relative py-1.5 group"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-volt-green group-hover:w-full transition-all duration-300 shadow-volt-glow" />
            </a>
          ))}
        </nav>

        {/* CTA & Mobile Menu Toggle */}
        <div className="flex-1 flex items-center justify-end space-x-4">
          <button
            onClick={openBooking}
            className="btn-volt px-5 py-2.5 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-widest shadow-volt-glow hover:shadow-volt-glow-hover hidden sm:block"
          >
            Book Session
          </button>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 text-white md:hidden transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-24 left-4 right-4 z-40 md:hidden bg-background-card/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-glass-shadow space-y-6 flex flex-col items-center"
          >
            <div className="flex items-center space-x-2 text-[10px] font-bold text-volt-green uppercase tracking-widest">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>Calibrated Athlete Menu</span>
            </div>
            
            <nav className="flex flex-col space-y-4 text-center font-heading text-sm font-extrabold tracking-wider uppercase w-full">
              {navLinks.map((link) => (
                <a 
                  key={link.label}
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-text-muted hover:text-white transition-colors py-2 border-b border-white/5 last:border-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openBooking();
              }}
              className="w-full btn-volt py-3.5 rounded-2xl text-xs font-heading font-extrabold uppercase tracking-widest shadow-volt-glow"
            >
              Book Free Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
