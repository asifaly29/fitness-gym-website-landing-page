import { motion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { Flame, Dumbbell, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';

export default function Classes() {
  const { openBooking } = useBooking();

  const disciplines = [
    {
      id: 'hiit',
      title: 'HIIT Conditioning',
      badge: 'High Intensity',
      duration: '45 mins',
      burn: '700 kcal',
      level: 'Lv. 3 / Advanced',
      description: 'Rapid metabolic conditioning combining high-speed calorie shreds, battle ropes, slam balls, and biometric monitoring to maximize EPOC.',
      focusColor: 'accent-orange',
      colorHex: '#FF4500',
      image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?auto=format&fit=crop&w=1200&q=85',
      icon: <Flame className="w-6 h-6 text-orange-red" />,
      svgBg: (
        <svg className="absolute right-0 bottom-0 w-32 h-32 opacity-10 group-hover:opacity-25 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 pointer-events-none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 5L15 60H45L35 95L85 40H50L50 5Z" stroke="#FF4500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 'powerlifting',
      title: 'Powerlifting Hypertrophy',
      badge: 'Advanced Strength',
      duration: '60 mins',
      burn: '500 kcal',
      level: 'Lv. 4 / Elite',
      description: 'Progressive athletic programming built on absolute squat, bench, and deadlift execution. Optimized for mechanical tension and deep muscle growth.',
      focusColor: 'accent-volt',
      colorHex: '#39FF14',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=85',
      icon: <Dumbbell className="w-6 h-6 text-volt-green" />,
      svgBg: (
        <svg className="absolute right-0 bottom-0 w-32 h-32 opacity-10 group-hover:opacity-25 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 pointer-events-none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="30" stroke="#39FF14" strokeWidth="2" strokeDasharray="6 6"/>
          <circle cx="50" cy="50" r="40" stroke="#39FF14" strokeWidth="1"/>
          <path d="M20 50H80" stroke="#39FF14" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'boxing',
      title: 'Combat Boxing',
      badge: 'Intermediate',
      duration: '50 mins',
      burn: '600 kcal',
      level: 'Lv. 2 / Adaptive',
      description: 'Real combat punch mechanics, defensive footwork, and high-octane heavy bag intervals. Perfect for agility, core strength, and raw coordination.',
      focusColor: 'accent-orange',
      colorHex: '#FF4500',
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=85',
      icon: <ShieldAlert className="w-6 h-6 text-orange-red" />,
      svgBg: (
        <svg className="absolute right-0 bottom-0 w-32 h-32 opacity-10 group-hover:opacity-25 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 pointer-events-none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="25" width="50" height="50" rx="4" stroke="#FF4500" strokeWidth="2"/>
          <circle cx="50" cy="50" r="10" stroke="#FF4500" strokeWidth="1.5"/>
          <path d="M15 15L35 35M85 15L65 35M15 85L35 65M85 85L65 65" stroke="#FF4500" strokeWidth="1" strokeDasharray="3 3"/>
        </svg>
      )
    },
    {
      id: 'yoga',
      title: 'Active Yoga',
      badge: 'All Levels',
      duration: '50 mins',
      burn: '300 kcal',
      level: 'Lv. 1 / Foundation',
      description: 'Mind-muscle connection, deep fascial releases, and dynamic breath-work. Restores joint mobility, calms the nervous system, and builds core endurance.',
      focusColor: 'accent-volt',
      colorHex: '#39FF14',
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=1200&q=85',
      icon: <Sparkles className="w-6 h-6 text-volt-green" />,
      svgBg: (
        <svg className="absolute right-0 bottom-0 w-32 h-32 opacity-10 group-hover:opacity-25 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 pointer-events-none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15C50 15 30 40 30 55C30 66 39 75 50 75C61 75 70 66 70 55C70 40 50 15 50 15Z" stroke="#39FF14" strokeWidth="2"/>
          <path d="M35 55H65" stroke="#39FF14" strokeWidth="1" strokeDasharray="2 2"/>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 15
      }
    }
  };

  return (
    <section id="disciplines" className="relative py-24 px-6 md:px-12 bg-background-primary overflow-hidden border-t border-white/5">
      {/* Decorative background grid and blurs */}
      <div className="absolute top-10 left-1/4 w-[350px] h-[350px] bg-orange-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-volt-green/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Title Block */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-orange-red font-heading text-xs font-bold uppercase tracking-widest block">DISCIPLINARY CORES</span>
          <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white tracking-tight leading-tight">
            ENGINEERED TO <span className="text-volt-green">DOMINATE</span>
          </h2>
          <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Choose your combat discipline. Our system is optimized to build functional strength, elite mental toughness, and maximum calorie shredding.
          </p>
        </div>

        {/* Dynamic Class Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {disciplines.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                borderColor: item.colorHex,
                boxShadow: item.id === 'hiit' || item.id === 'boxing'
                  ? '0 20px 40px -15px rgba(255, 69, 0, 0.25)'
                  : '0 20px 40px -15px rgba(57, 255, 20, 0.25)'
              }}
              className="group relative p-8 md:p-10 rounded-3xl glass-card border border-white/5 transition-all duration-500 flex flex-col justify-between min-h-[430px] overflow-hidden text-left cursor-default"
            >
              <img
                src={item.image}
                alt={`${item.title} class training`}
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/30" />

              {/* Graphic Hover Glow overlay */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, rgba(22,22,26,0.9) 0%, rgba(22,22,26,0.95) 100%), radial-gradient(circle 250px at 100% 100%, ${item.colorHex}25, transparent 100%)`
                }}
              />

              {/* Technical SVG Background illustration */}
              {item.svgBg}

              {/* Upper Section */}
              <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-text-muted tracking-widest block">Discipline</span>
                      <h3 className="font-heading font-black text-xl md:text-2xl text-white uppercase group-hover:text-volt-green transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Custom animated difficulty badge */}
                  <span className={`text-[10px] font-heading font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/10 transition-all duration-300 ${
                    item.focusColor === 'accent-volt' 
                      ? 'bg-volt-green/5 text-volt-green group-hover:border-volt-green/30' 
                      : 'bg-orange-red/5 text-orange-red group-hover:border-orange-red/30'
                  }`}>
                    {item.badge}
                  </span>
                </div>

                <p className="text-text-muted text-xs md:text-sm leading-relaxed max-w-md group-hover:text-text-light transition-colors duration-300">
                  {item.description}
                </p>
              </div>

              {/* Lower Section (Biometric stats & Trigger button) */}
              <div className="relative z-10 pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between mt-auto">
                <div className="flex space-x-6">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-text-muted tracking-wider block">Duration</span>
                    <span className="text-xs font-bold text-white uppercase">{item.duration}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-text-muted tracking-wider block">Avg Burn</span>
                    <span className="text-xs font-bold text-white uppercase">{item.burn}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-text-muted tracking-wider block">Difficulty</span>
                    <span className="text-xs font-bold text-white uppercase">{item.level}</span>
                  </div>
                </div>

                <motion.button
                  onClick={openBooking}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center space-x-2 text-xs font-heading font-black uppercase px-4 py-2.5 rounded-xl transition-all duration-300 ${
                    item.focusColor === 'accent-volt'
                      ? 'bg-volt-green text-black hover:shadow-volt-glow'
                      : 'bg-orange-red text-white hover:shadow-orange-glow'
                  }`}
                >
                  <span>Book Class</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>

              {/* Corner brackets details */}
              <div className="absolute top-0 left-0 w-8 h-[1px] bg-gradient-to-r from-white/10 to-transparent group-hover:from-volt-green/30" />
              <div className="absolute top-0 left-0 w-[1px] h-8 bg-gradient-to-b from-white/10 to-transparent group-hover:from-volt-green/30" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
