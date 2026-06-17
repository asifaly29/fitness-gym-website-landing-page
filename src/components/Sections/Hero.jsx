import { motion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { ArrowRight, Flame, Dumbbell, Sparkles, Heart, Activity } from 'lucide-react';

const heroImage =
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=85';

const spotlightImage =
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85';

export default function Hero() {
  const { openBooking } = useBooking();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 85, damping: 15 }
    }
  };

  const cardContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0, y: 20 },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 12 }
    }
  };

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center pt-28 pb-20 px-6 md:px-12 bg-background-primary overflow-hidden">
      <img
        src={heroImage}
        alt="Athletes training in a modern strength gym"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background-primary/90 via-background-primary/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-background-primary/20 to-transparent" />

      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-volt-green/5 rounded-full blur-[130px] pointer-events-none animate-pulse-volt" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-orange-red/5 rounded-full blur-[110px] pointer-events-none" />

      {/* Cyberpunk style corner borders for the entire hero screen */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/10 pointer-events-none" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/10 pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/10 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: High-Impact Typography & Copy */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left space-y-6"
        >
          {/* Animated Promo Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4.5 py-2 text-xs text-volt-green font-heading font-extrabold uppercase tracking-widest hover:border-volt-green/30 transition-all duration-300 cursor-default"
          >
            <span className="w-2 h-2 rounded-full bg-volt-green animate-ping" />
            <span>New Season Bootcamp Now Open</span>
          </motion.div>

          {/* Core Athletic Heading */}
          <motion.h1 
            variants={itemVariants}
            className="font-heading font-black text-5xl md:text-8.5xl leading-[0.95] tracking-tighter text-white uppercase"
          >
            REDEFINE <br />
            YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-volt-green via-volt-green to-white filter drop-shadow-[0_0_15px_rgba(57,255,20,0.2)]">LIMITS</span>
          </motion.h1>

          {/* Subtitle description */}
          <motion.p 
            variants={itemVariants}
            className="text-text-muted text-sm md:text-base max-w-xl leading-relaxed font-sans"
          >
            Experience our elite athletic training center. Powered by dynamic, high-performance coaches and designed to push your body beyond what you thought possible. Calibrated for biological outcomes.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-2"
          >
            <motion.button
              onClick={openBooking}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-volt px-8 py-4.5 rounded-2xl font-heading font-black text-xs tracking-widest uppercase hover:shadow-volt-glow-hover"
            >
              Claim Your Free Session
            </motion.button>
            <motion.a
              href="#workouts"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="border border-white/10 hover:border-white/40 text-white transition-all px-8 py-4.5 rounded-2xl font-heading font-black text-xs tracking-widest uppercase bg-white/5 hover:bg-white/10 flex items-center space-x-2"
            >
              <span>Explore Workouts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>

          {/* Interactive Hero metrics */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-md"
          >
            <div className="group cursor-default">
              <p className="font-heading font-black text-2xl md:text-3.5xl text-white group-hover:text-volt-green transition-colors">15K+</p>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Active Athletes</p>
            </div>
            <div className="group cursor-default">
              <p className="font-heading font-black text-2xl md:text-3.5xl text-white group-hover:text-orange-red transition-colors">4.9</p>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Google Rating</p>
            </div>
            <div className="group cursor-default">
              <p className="font-heading font-black text-2xl md:text-3.5xl text-white group-hover:text-volt-green transition-colors">50+</p>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Expert Coaches</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Showcase Cards Grid */}
        <motion.div 
          variants={cardContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 relative"
        >
          <motion.div
            variants={cardVariants}
            className="relative mb-4 overflow-hidden rounded-3xl border border-white/10 bg-[#111115] min-h-[280px] sm:min-h-[360px] glass-card"
          >
            <img
              src={spotlightImage}
              alt="Personal trainer coaching an athlete through a strength session"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-0 opacity-[0.18] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:28px_28px]" />
            <div className="absolute -top-16 right-6 h-52 w-52 rounded-full bg-volt-green/20 blur-[80px]" />
            <div className="absolute -bottom-20 left-4 h-56 w-56 rounded-full bg-orange-red/20 blur-[90px]" />
            <div className="absolute inset-x-8 bottom-0 h-28 rounded-t-full bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt-green/25 shadow-volt-glow" />
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
            <div className="relative z-10 flex min-h-[280px] sm:min-h-[360px] flex-col items-start justify-end p-8 text-left">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-volt-green/30 bg-black/50 text-volt-green shadow-volt-glow backdrop-blur-md">
                <Activity className="h-12 w-12" />
              </div>
              <p className="font-heading text-[10px] font-black uppercase tracking-[0.35em] text-orange-red">Performance Lab</p>
              <h3 className="mt-2 max-w-sm font-heading text-2xl font-black uppercase tracking-tight text-white sm:text-4xl">
                Strength. Speed. Recovery.
              </h3>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Strength Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, borderColor: '#39FF14', boxShadow: '0 15px 30px -10px rgba(57, 255, 20, 0.2)' }}
            className="glass-card glass-card-hover p-6 rounded-2xl text-left space-y-3 border border-white/5 flex flex-col justify-between h-[180px] group transition-all duration-350"
          >
            <div className="w-10 h-10 rounded-xl bg-volt-green/10 flex items-center justify-center text-volt-green transition-colors group-hover:bg-volt-green group-hover:text-black">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-extrabold text-white uppercase tracking-wider">Strength</h3>
              <p className="text-[11px] text-text-muted leading-relaxed mt-1 group-hover:text-text-light transition-colors">
                Powerlifting, barbell mechanics, and customized hypertrophy programming.
              </p>
            </div>
          </motion.div>

          {/* HIIT & Cardio Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, borderColor: '#FF4500', boxShadow: '0 15px 30px -10px rgba(255, 69, 0, 0.2)' }}
            className="glass-card glass-card-hover p-6 rounded-2xl text-left space-y-3 border border-white/5 flex flex-col justify-between h-[180px] lg:translate-y-6 group transition-all duration-350"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-red/10 flex items-center justify-center text-orange-red transition-colors group-hover:bg-orange-red group-hover:text-white">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-extrabold text-white uppercase tracking-wider">HIIT & Cardio</h3>
              <p className="text-[11px] text-text-muted leading-relaxed mt-1 group-hover:text-text-light transition-colors">
                High-speed conditioning, biometric logging, and fat oxidation.
              </p>
            </div>
          </motion.div>

          {/* Mobility Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, borderColor: '#39FF14', boxShadow: '0 15px 30px -10px rgba(57, 255, 20, 0.2)' }}
            className="glass-card glass-card-hover p-6 rounded-2xl text-left space-y-3 border border-white/5 flex flex-col justify-between h-[180px] group transition-all duration-350"
          >
            <div className="w-10 h-10 rounded-xl bg-volt-green/10 flex items-center justify-center text-volt-green transition-colors group-hover:bg-volt-green group-hover:text-black">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-extrabold text-white uppercase tracking-wider">Mobility</h3>
              <p className="text-[11px] text-text-muted leading-relaxed mt-1 group-hover:text-text-light transition-colors">
                Fascial release, dynamic joints recovery, and active stretching flow.
              </p>
            </div>
          </motion.div>

          {/* Nutrition Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, borderColor: '#FF4500', boxShadow: '0 15px 30px -10px rgba(255, 69, 0, 0.2)' }}
            className="glass-card glass-card-hover p-6 rounded-2xl text-left space-y-3 border border-white/5 flex flex-col justify-between h-[180px] lg:translate-y-6 group transition-all duration-350"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-red/10 flex items-center justify-center text-orange-red transition-colors group-hover:bg-orange-red group-hover:text-white">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-extrabold text-white uppercase tracking-wider">Nutrition</h3>
              <p className="text-[11px] text-text-muted leading-relaxed mt-1 group-hover:text-text-light transition-colors">
                Biometric fuel structures, custom metabolic macros, and supplements.
              </p>
            </div>
          </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
