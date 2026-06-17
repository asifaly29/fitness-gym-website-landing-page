import { useBooking } from '../../context/BookingContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Target, CheckSquare, Square } from 'lucide-react';

export default function BookingForm() {
  const {
    selectedDate,
    selectedTimeSlot,
    userData,
    updateUserData,
    errors
  } = useBooking();

  // Helper to render inline input error messages
  const renderError = (field) => {
    return (
      <AnimatePresence mode="wait">
        {errors[field] && (
          <motion.p
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="text-xs text-orange-red font-semibold mt-1.5 flex items-center space-x-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-red animate-pulse" />
            <span>{errors[field]}</span>
          </motion.p>
        )}
      </AnimatePresence>
    );
  };

  return (
    <div className="space-y-5 text-left">
      {/* Session Summary Pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#1C1C22]/80 border border-white/5 p-4 rounded-2xl flex items-center justify-between text-xs shadow-inner"
      >
        <div className="space-y-1">
          <span className="text-text-muted block text-[10px] uppercase font-bold tracking-wider">Workout Date</span>
          <span className="text-white font-black text-sm">{selectedDate}</span>
        </div>
        <div className="space-y-1 text-right">
          <span className="text-text-muted block text-[10px] uppercase font-bold tracking-wider">Selected Slot</span>
          <span className="text-volt-green font-black text-sm uppercase tracking-tight">{selectedTimeSlot}</span>
        </div>
      </motion.div>

      {/* Name Input Group */}
      <div className="space-y-1.5">
        <label className="block text-xs font-heading font-black text-white uppercase tracking-wider">
          Athlete Full Name
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
            <User className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="e.g. John Doe"
            value={userData.name}
            onChange={(e) => updateUserData({ name: e.target.value })}
            className={`input-field pl-10 ${errors.name ? 'border-orange-red bg-orange-red/5' : ''}`}
          />
        </div>
        {renderError('name')}
      </div>

      {/* Email Input Group */}
      <div className="space-y-1.5">
        <label className="block text-xs font-heading font-black text-white uppercase tracking-wider">
          Email Address
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
            <Mail className="w-4 h-4" />
          </span>
          <input
            type="email"
            placeholder="e.g. john@voltfit.com"
            value={userData.email}
            onChange={(e) => updateUserData({ email: e.target.value })}
            className={`input-field pl-10 ${errors.email ? 'border-orange-red bg-orange-red/5' : ''}`}
          />
        </div>
        {renderError('email')}
      </div>

      {/* Phone Input Group */}
      <div className="space-y-1.5">
        <label className="block text-xs font-heading font-black text-white uppercase tracking-wider">
          Phone Number
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
            <Phone className="w-4 h-4" />
          </span>
          <input
            type="tel"
            placeholder="e.g. +1 (555) 000-0000"
            value={userData.phone}
            onChange={(e) => updateUserData({ phone: e.target.value })}
            className={`input-field pl-10 ${errors.phone ? 'border-orange-red bg-orange-red/5' : ''}`}
          />
        </div>
        {renderError('phone')}
      </div>

      {/* Fitness Goal Dropdown Group */}
      <div className="space-y-1.5">
        <label className="block text-xs font-heading font-black text-white uppercase tracking-wider">
          Fitness Goal Category
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
            <Target className="w-4 h-4" />
          </span>
          <select
            value={userData.fitnessGoal}
            onChange={(e) => updateUserData({ fitnessGoal: e.target.value })}
            className="input-field pl-10 cursor-pointer py-3"
          >
            <option value="General Fitness">General Fitness Conditioning</option>
            <option value="Weight Loss">Weight Shredding & HIIT</option>
            <option value="Muscle Building">Muscle Hypertrophy & Powerlifting</option>
            <option value="Cardio Endurance">Explosive Cardio Endurance</option>
            <option value="Yoga & Recovery">Mobility & Yoga recovery</option>
          </select>
        </div>
        {renderError('fitnessGoal')}
      </div>

      {/* Personal Fitness Goal Textarea Group */}
      <div className="space-y-1.5">
        <label className="block text-xs font-heading font-black text-white uppercase tracking-wider">
          Personal Fitness Goals & Details
        </label>
        <textarea
          rows={3}
          placeholder="Describe your current fitness level, any injuries, or what you want to achieve during this premium training session..."
          value={userData.personalGoalDetails || ''}
          onChange={(e) => updateUserData({ personalGoalDetails: e.target.value })}
          className="input-field resize-none text-sm"
        />
      </div>

      {/* Option/Checkbox to include nutrition advice */}
      <div className="pt-1">
        <label className="flex items-start space-x-2.5 cursor-pointer text-text-muted hover:text-white transition-colors group">
          <input
            type="checkbox"
            className="sr-only"
            checked={userData.nutritionAdvice || false}
            onChange={(e) => updateUserData({ nutritionAdvice: e.target.checked })}
          />
          <span className="mt-0.5 text-volt-green transition-transform group-hover:scale-105">
            {userData.nutritionAdvice ? (
              <CheckSquare className="w-4 h-4 text-volt-green" />
            ) : (
              <Square className="w-4 h-4 text-[#2e2e38]" />
            )}
          </span>
          <span className="text-[11px] select-none leading-tight font-medium">
            Yes, I want my premium trainer to provide a 10-minute custom nutritional layout following the session.
          </span>
        </label>
      </div>
    </div>
  );
}
