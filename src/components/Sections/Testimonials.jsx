import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, ShieldCheck, Activity, Star } from 'lucide-react';

export default function Testimonials() {
  const cases = [
    {
      id: 'sarah-m',
      name: 'Sarah Montgomery',
      initials: 'S.M.',
      program: 'HIIT Conditioning & Flow',
      metricPrimary: '-18 lbs of fat',
      metricSecondary: '-6.2% body fat',
      image: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=900&q=85',
      quote: "IronFlex changed my entire biological outlook. The biometric telemetry helped me track exactly how my body was responding, and the recovery pods are literal cheat codes for soreness. My athletic performance has never been higher.",
      trustScore: '100% Calibrated',
      colorHex: '#FF4500',
      badgeColor: 'bg-orange-red/10 text-orange-red border-orange-red/20'
    },
    {
      id: 'david-k',
      name: 'David Kendrick',
      initials: 'D.K.',
      program: 'Powerlifting Hypertrophy',
      metricPrimary: '+90 lbs deadlift',
      metricSecondary: '+12 lbs muscle',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85',
      quote: "Coach Marcus's force vector analysis completely rebuilt my squat and deadlift mechanics. My lifting forms have never felt so light, clean, and mechanically precise. The strength gains are unreal.",
      trustScore: 'Elite Performance',
      colorHex: '#39FF14',
      badgeColor: 'bg-volt-green/10 text-volt-green border-volt-green/20'
    },
    {
      id: 'marcus-t',
      name: 'Marcus Thorne',
      initials: 'M.T.',
      program: 'HIIT & Combat Boxing',
      metricPrimary: '+14% VO2 Max',
      metricSecondary: '-22 lbs of fat',
      image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=900&q=85',
      quote: "The high-octane conditioning timetables are brutal but highly effective. I shredded weight faster than ever, and my cardiac stamina is at an all-time peak capacity. The coach accountability keeps you locked in.",
      trustScore: 'Max Conditioning',
      colorHex: '#39FF14',
      badgeColor: 'bg-volt-green/10 text-volt-green border-volt-green/20'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 }
      }
    })
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === cases.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? cases.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="relative py-24 px-6 md:px-12 bg-background-primary/80 overflow-hidden border-t border-white/5">
      {/* Decorative background vectors */}
      <div className="absolute top-1/4 left-1/10 w-[300px] h-[300px] bg-volt-green/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[350px] h-[350px] bg-orange-red/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Title Block */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-orange-red font-heading text-xs uppercase tracking-widest block font-bold">BIOMETRIC PROOF</span>
          <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white tracking-tight leading-tight">
            ATHLETE <span className="text-volt-green">TRANSFORMATIONS</span>
          </h2>
          <p className="text-text-muted text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Real data. Verified biometric outcomes. Discover how high-performance individuals achieve raw results through our athletic training systems.
          </p>
        </div>

        {/* Carousel Slider area */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          
          {/* Main Transformation Container */}
          <div className="relative overflow-hidden min-h-[380px] md:min-h-[340px] rounded-3xl glass-card border border-white/10 p-8 md:p-12 shadow-glass-shadow">
            <img
              src={cases[activeIndex].image}
              alt={`${cases[activeIndex].name} training transformation`}
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/45" />
            
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Quote className="w-40 h-40 text-white" />
            </div>

            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Left col: Avatar initials and stats */}
                <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
                  
                  {/* Glowing Initials circle */}
                  <div
                    className="h-32 w-32 overflow-hidden rounded-2xl border-2 shadow-2xl relative"
                    style={{ 
                      borderColor: cases[activeIndex].colorHex,
                      boxShadow: `0 0 20px -5px ${cases[activeIndex].colorHex}80` 
                    }}
                  >
                    <img
                      src={cases[activeIndex].image}
                      alt={`${cases[activeIndex].name} athlete portrait`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                  </div>

                  {/* Primary & Secondary metrics badges */}
                  <div className="space-y-2 w-full">
                    <div className={`border px-4 py-2 rounded-xl text-center font-heading font-black text-sm uppercase tracking-wide ${cases[activeIndex].badgeColor}`}>
                      {cases[activeIndex].metricPrimary}
                    </div>
                    <div className="bg-white/5 border border-white/5 px-4 py-1.5 rounded-xl text-center text-[10px] uppercase font-bold text-text-muted">
                      {cases[activeIndex].metricSecondary}
                    </div>
                  </div>
                </div>

                {/* Right col: Name, Program, Quote, Trust indicator */}
                <div className="lg:col-span-8 flex flex-col justify-between text-left space-y-6">
                  
                  <div className="space-y-2">
                    {/* Stars Trust indicator */}
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-volt-green text-volt-green" />
                      ))}
                      <span className="text-[10px] font-bold text-volt-green uppercase tracking-wider ml-2 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Athlete
                      </span>
                    </div>

                    <h3 className="font-heading font-black text-xl md:text-2xl text-white uppercase tracking-tight">
                      {cases[activeIndex].name}
                    </h3>
                    <span className="text-xs font-heading font-bold text-orange-red uppercase tracking-widest block">
                      Program: {cases[activeIndex].program}
                    </span>
                  </div>

                  <p className="text-text-muted text-xs md:text-sm leading-relaxed italic">
                    "{cases[activeIndex].quote}"
                  </p>

                  <div className="flex items-center space-x-2.5 pt-4 border-t border-white/5 text-[10px] text-text-muted font-bold uppercase tracking-wider">
                    <Activity className="w-4 h-4 text-volt-green animate-pulse" />
                    <span>CALIBRATED BIOMETRIC OUTCOME &bull; </span>
                    <span className="text-white">{cases[activeIndex].trustScore}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Left / Right Arrow Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-8 p-3 rounded-full bg-background-card border border-white/10 text-white hover:text-volt-green hover:border-volt-green hover:shadow-volt-glow transition-all duration-300 z-20 group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-8 p-3 rounded-full bg-background-card border border-white/10 text-white hover:text-volt-green hover:border-volt-green hover:shadow-volt-glow transition-all duration-300 z-20 group"
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>

        </div>

        {/* Dynamic Pagination dots */}
        <div className="flex justify-center space-x-2.5">
          {cases.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > activeIndex ? 1 : -1);
                setActiveIndex(i);
              }}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                i === activeIndex ? 'w-8 bg-volt-green shadow-volt-glow' : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
