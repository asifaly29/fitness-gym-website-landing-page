import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Award, Shield, Star, Activity } from 'lucide-react';

function Counter({ value, duration = 1.5, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(value);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = 25; // ms
    const totalSteps = totalMiliseconds / incrementTime;
    const stepIncrement = (end - start) / totalSteps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const nextCount = start + stepIncrement * currentStep;
      if (currentStep >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(nextCount);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  const formattedCount = Number.isInteger(parseFloat(value))
    ? Math.round(count).toLocaleString()
    : count.toFixed(1);

  return (
    <span ref={ref} className="font-heading font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tighter">
      {formattedCount}{suffix}
    </span>
  );
}

export default function Stats() {
  const stats = [
    {
      id: 'athletes',
      label: 'Active Athletes',
      value: 15000,
      suffix: '+',
      description: 'Breaking barriers daily across the globe.',
      icon: <Users className="w-6 h-6 text-volt-green" />,
      glowColor: 'rgba(57, 255, 20, 0.15)'
    },
    {
      id: 'coaches',
      label: 'Master Coaches',
      value: 50,
      suffix: '+',
      description: 'Olympic pedigrees and elite certified professionals.',
      icon: <Award className="w-6 h-6 text-orange-red" />,
      glowColor: 'rgba(255, 69, 0, 0.15)'
    },
    {
      id: 'facilities',
      label: 'Premium Facilities',
      value: 12,
      suffix: '+',
      description: 'State-of-the-art recovery zones and power racks.',
      icon: <Shield className="w-6 h-6 text-volt-green" />,
      glowColor: 'rgba(57, 255, 20, 0.15)'
    },
    {
      id: 'rating',
      label: 'Satisfaction Rate',
      value: 4.9,
      suffix: '/5',
      description: 'Rated highest in training intensity and results.',
      icon: <Star className="w-6 h-6 text-orange-red fill-orange-red" />,
      glowColor: 'rgba(255, 69, 0, 0.15)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <section className="relative py-20 px-6 md:px-12 bg-background-primary overflow-hidden border-t border-white/5">
      {/* Background HUD tech details */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      {/* Floating abstract decorative elements */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-volt-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-orange-red/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header HUD layout */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 space-y-6 md:space-y-0">
          <div className="text-left space-y-3">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-volt-green animate-pulse" />
              <span className="text-volt-green font-heading text-xs font-bold uppercase tracking-widest">PERFORMANCE TELEMETRY</span>
            </div>
            <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white tracking-tight leading-none">
              IRONFLEX IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-volt-green to-volt-green">NUMBERS</span>
            </h2>
          </div>
          <div className="max-w-md text-left md:text-right">
            <p className="text-text-muted text-sm leading-relaxed">
              Every rep, every athlete, every transformation is logged and optimized. Our facility operates on mechanical precision and biological results.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              whileHover={{ 
                y: -6, 
                borderColor: stat.id === 'athletes' || stat.id === 'facilities' ? '#39FF14' : '#FF4500',
                boxShadow: stat.id === 'athletes' || stat.id === 'facilities' 
                  ? '0 10px 30px -10px rgba(57, 255, 20, 0.25)' 
                  : '0 10px 30px -10px rgba(255, 69, 0, 0.25)'
              }}
              className="relative p-8 rounded-2xl glass-card border border-white/5 transition-all duration-500 overflow-hidden flex flex-col justify-between text-left group"
            >
              {/* Subtle card glow overlay */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle 120px at 50% 20px, ${stat.glowColor}, transparent)`
                }}
              />

              {/* Decorative HUD Corner brackets */}
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/20 group-hover:border-volt-green transition-colors" />
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/20 group-hover:border-volt-green transition-colors" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/20 group-hover:border-volt-green transition-colors" />
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/20 group-hover:border-volt-green transition-colors" />

              {/* Top row: Icon and HUD indicator */}
              <div className="flex justify-between items-center mb-6">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                  {stat.icon}
                </div>
                <div className="flex space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-volt-green transition-colors" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-volt-green transition-colors animation-delay-150" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-volt-green transition-colors animation-delay-300" />
                </div>
              </div>

              {/* Stats values */}
              <div className="space-y-2">
                <div className="flex items-baseline">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="font-heading font-extrabold text-sm uppercase tracking-wider text-white">
                  {stat.label}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed group-hover:text-text-light transition-colors">
                  {stat.description}
                </p>
              </div>
              
              {/* Bottom decorative bar */}
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mt-6 group-hover:via-volt-green/30 transition-colors" />
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
