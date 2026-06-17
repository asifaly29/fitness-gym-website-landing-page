import { useBooking } from '../../context/BookingContext';
import { Sunrise, Sun, Sunset } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TimeSlotSelector() {
  const {
    selectedDate,
    selectedTimeSlot,
    setSelectedTimeSlot,
    getAvailableSlots,
    errors
  } = useBooking();

  // If no date is selected yet, guide the user
  if (!selectedDate) {
    return (
      <div className="border border-dashed border-white/10 rounded-2xl p-8 text-center text-sm text-text-muted bg-[#121217]/50">
        Please select a workout date on the calendar first to view available training sessions.
      </div>
    );
  }

  const slotsList = getAvailableSlots();

  // Categorize slots
  const getCategory = (timeStr) => {
    if (timeStr.includes('AM')) return 'Morning';
    
    const hour = parseInt(timeStr.split(':')[0], 10);
    // 12 PM - 4:59 PM is Afternoon, 5:00 PM onwards is Evening
    if (hour === 12 || (hour >= 1 && hour <= 4)) {
      return 'Afternoon';
    }
    return 'Evening';
  };

  const categories = [
    {
      id: 'Morning',
      name: 'Morning Sessions',
      icon: Sunrise,
      colorClass: 'text-amber-400',
      bgLight: 'bg-amber-400/5',
      borderLight: 'border-amber-400/10',
    },
    {
      id: 'Afternoon',
      name: 'Afternoon Sessions',
      icon: Sun,
      colorClass: 'text-volt-green',
      bgLight: 'bg-volt-green/5',
      borderLight: 'border-volt-green/10',
    },
    {
      id: 'Evening',
      name: 'Evening Sessions',
      icon: Sunset,
      colorClass: 'text-orange-red',
      bgLight: 'bg-orange-red/5',
      borderLight: 'border-orange-red/10',
    }
  ];

  // Group the slots
  const groupedSlots = {
    Morning: [],
    Afternoon: [],
    Evening: []
  };

  slotsList.forEach(slotObj => {
    const cat = getCategory(slotObj.time);
    groupedSlots[cat].push(slotObj);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-1.5 text-left">
        <label className="block text-xs font-heading font-bold text-white uppercase tracking-wider">
          Choose Coaching Slot
        </label>
        <p className="text-[11px] text-text-muted">
          Select a time window matching your energy peaks.
        </p>
      </div>

      <div className="space-y-4">
        {categories.map(cat => {
          const slots = groupedSlots[cat.id];
          if (!slots || slots.length === 0) return null;

          const IconComponent = cat.icon;

          return (
            <div
              key={cat.id}
              className={`p-4 rounded-2xl border ${cat.borderLight} ${cat.bgLight} space-y-3 text-left`}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-2 pb-1">
                <IconComponent className={`w-3.5 h-3.5 ${cat.colorClass}`} />
                <span className="font-heading font-black text-xs text-white uppercase tracking-wider">
                  {cat.name}
                </span>
              </div>

              {/* Slots Grid */}
              <div className="grid grid-cols-3 gap-2">
                {slots.map(slotObj => {
                  const isActive = selectedTimeSlot === slotObj.time;
                  const isAvailable = slotObj.isAvailable;

                  return (
                    <motion.button
                      key={slotObj.time}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => setSelectedTimeSlot(slotObj.time)}
                      whileHover={isAvailable ? { scale: 1.03 } : {}}
                      whileTap={isAvailable ? { scale: 0.97 } : {}}
                      className={`py-2 px-1 rounded-xl text-xs font-semibold text-center transition-all border cursor-pointer ${
                        !isAvailable
                          ? 'bg-neutral-950/40 text-neutral-600 border-neutral-900 line-through cursor-not-allowed'
                          : isActive
                          ? 'bg-volt-green text-black border-volt-green font-bold shadow-volt-glow'
                          : 'bg-[#1C1C22]/50 border-white/5 text-white hover:border-volt-green/40 hover:bg-[#1C1C22]'
                      }`}
                    >
                      {slotObj.time}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {errors.selectedTimeSlot && (
        <p className="text-xs text-orange-red font-semibold text-left mt-2">{errors.selectedTimeSlot}</p>
      )}
    </div>
  );
}
