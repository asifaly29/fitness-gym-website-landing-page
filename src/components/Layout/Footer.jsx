import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MessageCircle, Briefcase, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please provide a valid email address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Invalid email address format.');
      return;
    }

    setError('');
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setIsSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#0A0A0B] border-t border-white/5 py-16 px-6 md:px-12 mt-auto relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-volt-green/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-16 right-0 w-80 h-80 bg-orange-red/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-12 relative z-10">
        
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-6 text-left">
          <a href="#" className="flex items-center space-x-2 group">
            <span className="font-heading font-black text-2xl tracking-tighter text-white uppercase group-hover:text-volt-green transition-colors">
              VOLT<span className="text-volt-green font-light group-hover:text-white transition-colors">FIT</span>
            </span>
            <div className="w-2.5 h-2.5 rounded-full bg-orange-red animate-ping" />
          </a>
          <p className="text-text-muted text-xs md:text-sm leading-relaxed max-w-sm">
            High-octane training for high-performance individuals. Transform your mindset, break physical boundaries, and achieve true muscle power with scientific biometrics.
          </p>

          {/* Socials */}
          <div className="flex space-x-4">
            <a href="#" className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-text-muted hover:text-volt-green hover:border-volt-green/20 hover:shadow-volt-glow transition-all duration-300">
              <Camera className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-text-muted hover:text-volt-green hover:border-volt-green/20 hover:shadow-volt-glow transition-all duration-300">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-text-muted hover:text-volt-green hover:border-volt-green/20 hover:shadow-volt-glow transition-all duration-300">
              <Briefcase className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="md:col-span-2 text-left">
          <h4 className="font-heading text-xs font-bold text-white uppercase tracking-widest mb-6 border-l-2 border-volt-green pl-2.5">
            Quick Links
          </h4>
          <ul className="space-y-3.5 text-xs font-semibold text-text-muted uppercase tracking-wider">
            <li><a href="#workouts" className="hover:text-volt-green transition-colors">Workouts</a></li>
            <li><a href="#disciplines" className="hover:text-volt-green transition-colors">Disciplines</a></li>
            <li><a href="#trainers" className="hover:text-volt-green transition-colors">Coaches</a></li>
            <li><a href="#pricing" className="hover:text-volt-green transition-colors">Pricing plans</a></li>
            <li><a href="#testimonials" className="hover:text-volt-green transition-colors">Reviews</a></li>
          </ul>
        </div>

        {/* Contact Support Column */}
        <div className="md:col-span-3 text-left space-y-6">
          <h4 className="font-heading text-xs font-bold text-white uppercase tracking-widest border-l-2 border-orange-red pl-2.5">
            Support Telemetry
          </h4>
          <ul className="space-y-4 text-xs text-text-muted">
            <li className="flex items-start space-x-3.5 leading-relaxed">
              <MapPin className="w-4 h-4 text-orange-red flex-shrink-0 mt-0.5" />
              <span>100 Energy Plaza, Power District, NY 10001</span>
            </li>
            <li className="flex items-center space-x-3.5">
              <Mail className="w-4 h-4 text-orange-red flex-shrink-0" />
              <a href="mailto:support@voltfit.com" className="hover:text-white transition-colors">support@voltfit.com</a>
            </li>
            <li className="flex items-center space-x-3.5">
              <Phone className="w-4 h-4 text-orange-red flex-shrink-0" />
              <a href="tel:+15558658348" className="hover:text-white transition-colors">+1 (555) VOLT-FIT</a>
            </li>
          </ul>
        </div>

        {/* Email Newsletter Newsletter */}
        <div className="md:col-span-3 text-left space-y-6">
          <h4 className="font-heading text-xs font-bold text-white uppercase tracking-widest border-l-2 border-volt-green pl-2.5">
            Telemetry Intel
          </h4>
          <p className="text-xs text-text-muted leading-relaxed">
            Subscribe to receive biometric optimization newsletters, training methods, and priority event schedules.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-3.5 relative">
            <div className="relative">
              <input
                type="email"
                placeholder="Enter athlete email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field pr-12 text-xs font-medium"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-volt-green text-black hover:bg-white transition-colors shadow-volt-glow"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-[10px] text-orange-red font-bold uppercase tracking-wider"
                >
                  {error}
                </motion.p>
              )}
              {isSubscribed && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-[10px] text-volt-green font-bold uppercase tracking-wider flex items-center space-x-1.5 success-glow p-2 rounded-lg border border-volt-green/20 bg-volt-green/5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>SUBSCRIBED SECURELY!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase font-bold tracking-widest text-text-muted space-y-4 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} VOLTFIT Gym. Biometrically calibrated. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
