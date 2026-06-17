import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MessageCircle, Briefcase, Target, Zap, Sparkles } from 'lucide-react';

export default function Trainers() {
  const trainers = [
    {
      id: 'marcus',
      name: 'Coach Marcus Vance',
      tagline: 'Master Strength Coach',
      tag: 'Strength & Mechanics',
      bio: '15+ years of Olympic lifting pedigree. Biomechanical perfectionist. Specializes in force vector optimization and raw barbell kinetic engineering.',
      icon: <Target className="w-5 h-5 text-volt-green" />,
      colorHex: '#39FF14',
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
      hudStats: [
        { label: 'Squat Ratio', value: '2.8x BW' },
        { label: 'Deadlift', value: '3.2x BW' },
        { label: 'Calibration', value: 'OPTIMAL' },
        { label: 'System Code', value: 'STR-V5.0' }
      ],
      socials: { instagram: '#', twitter: '#', linkedin: '#' }
    },
    {
      id: 'elena',
      name: 'Elena Rostova',
      tagline: 'Conditioning Specialist',
      tag: 'HIIT & Performance',
      bio: 'Former Olympic Track athlete. Mental toughness architect. Designs high-metabolic conditioning structures and VO2 max extension programs.',
      icon: <Zap className="w-5 h-5 text-orange-red" />,
      colorHex: '#FF4500',
      image: 'https://images.unsplash.com/photo-1609899464726-209befaac5d8?auto=format&fit=crop&w=900&q=85',
      hudStats: [
        { label: 'VO2 Max', value: '74 ml/min' },
        { label: 'EPOC Target', value: '48 Hrs' },
        { label: 'Calibration', value: 'PEAK' },
        { label: 'System Code', value: 'HIIT-V2.1' }
      ],
      socials: { instagram: '#', twitter: '#', linkedin: '#' }
    },
    {
      id: 'jaxson',
      name: 'Jaxson Sterling',
      tagline: 'Combat & Recovery Expert',
      tag: 'Boxing & Recovery',
      bio: 'Professional cruiserweight contender. Mobility practitioner. Blends explosive boxing combat mechanics with state-of-the-art joint recovery flow.',
      icon: <Sparkles className="w-5 h-5 text-volt-green" />,
      colorHex: '#39FF14',
      image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85',
      hudStats: [
        { label: 'Reflex Rate', value: '0.12s' },
        { label: 'Joint Flow', value: '98% ROM' },
        { label: 'Calibration', value: 'ACTIVE' },
        { label: 'System Code', value: 'BOX-V8.4' }
      ],
      socials: { instagram: '#', twitter: '#', linkedin: '#' }
    }
  ];

  const [activeHud, setActiveHud] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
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
    <section id="trainers" className="relative py-24 px-6 md:px-12 bg-background-primary overflow-hidden border-t border-white/5">
      {/* HUD Diagonal overlay decoration */}
      <div className="absolute inset-y-0 right-0 w-[45%] bg-gradient-to-l from-volt-green/[0.01] to-transparent pointer-events-none skew-x-12" />
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-volt-green/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end space-y-6 md:space-y-0">
          <div className="text-left space-y-3">
            <span className="text-orange-red font-heading text-xs font-bold uppercase tracking-widest block">HUMAN ARCHITECTURE</span>
            <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white tracking-tight leading-none">
              MASTER <span className="text-volt-green">COACHES</span>
            </h2>
          </div>
          <div className="max-w-md text-left">
            <p className="text-text-muted text-sm leading-relaxed">
              Equipped with mechanical precision, sporting science, and absolute field experience. They do not just coach; they optimize your biology.
            </p>
          </div>
        </div>

        {/* Trainers Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {trainers.map((trainer) => (
            <motion.div
              key={trainer.id}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                borderColor: trainer.colorHex,
                boxShadow: trainer.id === 'elena'
                  ? '0 25px 50px -12px rgba(255, 69, 0, 0.2)'
                  : '0 25px 50px -12px rgba(57, 255, 20, 0.2)'
              }}
              className="group relative rounded-3xl glass-card border border-white/5 transition-all duration-500 overflow-hidden flex flex-col justify-between h-[520px] text-left"
              onMouseEnter={() => setActiveHud(trainer.id)}
              onMouseLeave={() => setActiveHud(null)}
            >
              <div className="h-[240px] w-full relative bg-[#111115] overflow-hidden flex items-center justify-center border-b border-white/5">
                <img
                  src={trainer.image}
                  alt={`${trainer.name} coaching at VoltFit`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:15px_15px]" />
                
                {/* Tech target/radar circles */}
                <div className="absolute w-32 h-32 rounded-full border border-white/5 animate-pulse" />
                <div className="absolute w-44 h-44 rounded-full border border-white/5" />
                <div className="absolute w-56 h-56 rounded-full border border-white/[0.02]" />

                {/* Mesh background gradient representing coach energy */}
                <div 
                  className="absolute w-28 h-28 rounded-full blur-[45px] opacity-40 group-hover:scale-125 transition-transform duration-700" 
                  style={{ backgroundColor: trainer.colorHex }}
                />

                {/* Tactical status display */}
                <div className="absolute bottom-4 left-6 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 text-[9px] font-bold text-white tracking-widest uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-volt-green animate-ping" />
                  <span>CALIBRATION ACTIVE</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between relative">
                
                {/* Information */}
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-orange-red tracking-widest block">
                      {trainer.tagline}
                    </span>
                    <h3 className="font-heading font-black text-xl text-white uppercase group-hover:text-volt-green transition-colors">
                      {trainer.name}
                    </h3>
                  </div>

                  <p className="text-text-muted text-xs leading-relaxed group-hover:text-text-light transition-colors duration-300">
                    {trainer.bio}
                  </p>
                </div>

                {/* Mechanical Precision Tag - Hovering HUD overlay */}
                <div className="mt-4 relative">
                  <div className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 cursor-pointer hover:bg-white/10 transition-colors">
                    {trainer.icon}
                    <span className="font-heading text-xs font-bold text-white uppercase tracking-wider">
                      {trainer.tag}
                    </span>
                  </div>

                  {/* High precision HUD readouts panel - dynamic mechanical hover state */}
                  <AnimatePresence>
                    {activeHud === trainer.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                        className="absolute bottom-full mb-3 left-0 right-0 p-5 rounded-2xl bg-black border border-white/20 shadow-2xl backdrop-blur-xl z-20 space-y-4"
                      >
                        <div className="flex justify-between items-center border-b border-white/10 pb-2">
                          <span className="text-[9px] font-heading font-black tracking-widest text-volt-green uppercase">
                            BIOMETRIC SYSTEM STATE
                          </span>
                          <span className="text-[9px] font-mono text-white/50">
                            ONLINE
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {trainer.hudStats.map((stat, i) => (
                            <div key={i} className="text-left border-l border-volt-green/30 pl-2">
                              <span className="text-[8px] text-text-muted uppercase block font-bold tracking-wider">
                                {stat.label}
                              </span>
                              <span className="text-xs font-heading font-black text-white uppercase">
                                {stat.value}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1.2 }}
                            className="bg-volt-green h-full"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Socials & Tech Corner bracket */}
                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-6">
                  <div className="flex space-x-3">
                    <a href={trainer.socials.instagram} className="p-2 rounded-lg bg-white/5 border border-white/5 text-text-muted hover:text-volt-green hover:border-volt-green/20 transition-all duration-300">
                      <Camera className="w-4 h-4" />
                    </a>
                    <a href={trainer.socials.twitter} className="p-2 rounded-lg bg-white/5 border border-white/5 text-text-muted hover:text-volt-green hover:border-volt-green/20 transition-all duration-300">
                      <MessageCircle className="w-4 h-4" />
                    </a>
                    <a href={trainer.socials.linkedin} className="p-2 rounded-lg bg-white/5 border border-white/5 text-text-muted hover:text-volt-green hover:border-volt-green/20 transition-all duration-300">
                      <Briefcase className="w-4 h-4" />
                    </a>
                  </div>
                  
                  <span className="text-[10px] font-heading font-bold text-white/20 uppercase tracking-widest group-hover:text-volt-green/60 transition-colors">
                    {trainer.id.toUpperCase()}-01
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
