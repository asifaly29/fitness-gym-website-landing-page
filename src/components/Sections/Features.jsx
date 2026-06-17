import { motion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { Dumbbell, Flame, Sparkles, Target, ArrowRight, Calendar } from 'lucide-react';

export default function Features() {
  const { openBooking } = useBooking();

  const classes = [
    {
      title: 'Powerlifting Syndicate',
      time: 'Mon, Wed, Fri | 6:00 AM',
      level: 'Advanced',
      color: 'border-l-volt-green',
      colorHex: '#39FF14',
      image: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=900&q=85',
      icon: <Dumbbell className="w-5 h-5 text-volt-green" />
    },
    {
      title: 'Volt Shred Circuit',
      time: 'Everyday | 8:00 AM & 5:00 PM',
      level: 'All Levels',
      color: 'border-l-orange-red',
      colorHex: '#FF4500',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85',
      icon: <Flame className="w-5 h-5 text-orange-red" />
    },
    {
      title: 'Mobility & Flow State',
      time: 'Tue, Thu | 7:00 PM',
      level: 'Beginner Friendly',
      color: 'border-l-volt-green',
      colorHex: '#39FF14',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85',
      icon: <Sparkles className="w-5 h-5 text-volt-green" />
    },
    {
      title: 'Combat Boxing Club',
      time: 'Sat | 10:00 AM',
      level: 'Intermediate',
      color: 'border-l-orange-red',
      colorHex: '#FF4500',
      image: 'https://images.unsplash.com/photo-1495555687398-3f50d6e79e1e?auto=format&fit=crop&w=900&q=85',
      icon: <Target className="w-5 h-5 text-orange-red" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="workouts" className="py-24 px-6 md:px-12 bg-background-primary/50 relative border-t border-white/5">
      {/* HUD corner indicator */}
      <div className="absolute top-6 left-6 text-[9px] font-mono text-white/20 tracking-wider flex items-center space-x-1.5 pointer-events-none">
        <Calendar className="w-3.5 h-3.5" />
        <span>TIMETABLE STATUS: RE-CALIBRATED</span>
      </div>

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title Block */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-orange-red font-heading text-xs uppercase tracking-widest block font-bold">WEEKLY TIMETABLE</span>
          <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white tracking-tight">
            CHOOSE YOUR <span className="text-volt-green">BATTLEGROUND</span>
          </h2>
          <p className="text-text-muted text-sm leading-relaxed max-w-lg mx-auto">
            High energy, performance-driven classes led by certified master level coaches. Push your strength, explosive speed, and cardiovascular conditioning.
          </p>
        </div>

        {/* Classes Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left"
        >
          {classes.map((cls, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                y: -6,
                borderColor: cls.colorHex,
                boxShadow: cls.colorHex === '#39FF14' 
                  ? '0 15px 30px -10px rgba(57, 255, 20, 0.2), 0 0 0 1px rgba(57, 255, 20, 0.2)' 
                  : '0 15px 30px -10px rgba(255, 69, 0, 0.2), 0 0 0 1px rgba(255, 69, 0, 0.2)'
              }}
              className={`relative glass-card p-6 rounded-2xl border-l-4 ${cls.color} transition-all duration-500 flex flex-col justify-between h-[290px] group overflow-hidden`}
            >
              <img
                src={cls.image}
                alt={`${cls.title} workout session`}
                className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/25" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
                    {cls.icon}
                  </div>
                  <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest mt-1">
                    SLOT {idx+1}
                  </span>
                </div>
                <h3 className="font-heading font-extrabold text-base text-white mb-1 uppercase tracking-tight group-hover:text-volt-green transition-colors">
                  {cls.title}
                </h3>
                <p className="text-xs text-text-muted">{cls.time}</p>
              </div>

              <div className="relative z-10 flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                <span className="text-[9px] bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/80 font-bold uppercase tracking-wider">
                  {cls.level}
                </span>
                <button
                  onClick={openBooking}
                  className="text-xs text-volt-green font-heading font-bold hover:text-white hover:underline transition-colors flex items-center space-x-1"
                >
                  <span>Register</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
