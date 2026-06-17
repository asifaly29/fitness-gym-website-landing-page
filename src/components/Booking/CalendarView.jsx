import { useState } from 'react';
import { useBooking } from '../../context/BookingContext';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

export default function CalendarView() {
  const {
    selectedDate,
    setSelectedDate,
    setSelectedTimeSlot,
    bookedSlots,
    defaultTimeSlots,
    errors
  } = useBooking();

  // Local state to keep track of the currently viewed month/year in the calendar
  const [currentViewDate, setCurrentViewDate] = useState(() => {
    // Default to currently selected date if exists, otherwise today
    return selectedDate ? new Date(selectedDate) : new Date();
  });

  const year = currentViewDate.getFullYear();
  const month = currentViewDate.getMonth(); // 0-11

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Helper to format date string to YYYY-MM-DD
  const formatDateString = (y, m, d) => {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  // Get total days in the month
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Get first day of the month as a day index (0 = Sun, 1 = Mon, etc.)
  const firstDayIndex = new Date(year, month, 1).getDay();

  // Navigation handlers
  const handlePrevMonth = () => {
    setCurrentViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentViewDate(new Date(year, month + 1, 1));
  };

  // Check if a date is in the past
  const isPastDate = (day) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dateToCheck = new Date(year, month, day);
    return dateToCheck < today;
  };

  // Check if a day is weekend
  const isWeekend = (day) => {
    const dayOfWeek = new Date(year, month, day).getDay();
    return dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
  };

  // Generate blank padding array
  const blanks = Array.from({ length: firstDayIndex }, () => null);

  // Generate days array
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  // Combine padding and days for rendering
  const gridCells = [...blanks, ...days];

  return (
    <div className="bg-[#121217] border border-white/5 rounded-2xl p-4 space-y-4 shadow-glass-shadow">
      {/* Calendar Header */}
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <CalendarIcon className="w-4 h-4 text-volt-green" />
          <h4 className="font-heading font-black text-sm text-white uppercase tracking-wider">
            {monthNames[month]} {year}
          </h4>
        </div>
        <div className="flex space-x-1">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-text-muted hover:text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
            aria-label="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-text-muted hover:text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
            aria-label="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-[10px] font-heading font-bold text-text-muted uppercase py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {gridCells.map((day, idx) => {
          if (day === null) {
            return <div key={`blank-${idx}`} className="aspect-square bg-transparent" />;
          }

          const dateStr = formatDateString(year, month, day);
          const active = selectedDate === dateStr;
          const disabled = isPastDate(day);
          const weekend = isWeekend(day);

          // Calculate available slots
          const bookedForDay = Object.keys(bookedSlots || {}).filter(key =>
            key.startsWith(`${dateStr}_`)
          ).length;
          const availableCount = defaultTimeSlots.length - bookedForDay;
          const isFullyBooked = availableCount === 0;

          return (
            <button
              key={`day-${day}`}
              type="button"
              disabled={disabled}
              onClick={() => {
                setSelectedDate(dateStr);
                setSelectedTimeSlot(''); // Reset time selection when date changes
              }}
              className={`relative aspect-square flex flex-col items-center justify-between p-1.5 rounded-xl transition-all border cursor-pointer ${
                disabled
                  ? 'bg-neutral-950/20 border-transparent text-neutral-600 cursor-not-allowed opacity-30 line-through'
                  : active
                  ? 'bg-volt-green text-black border-volt-green shadow-volt-glow font-extrabold transform scale-105 z-10'
                  : weekend
                  ? 'bg-orange-red/5 border-orange-red/10 text-orange-red hover:bg-orange-red/10 hover:border-orange-red/35'
                  : 'bg-white/5 border-white/10 text-white hover:border-volt-green/50 hover:bg-white/10'
              }`}
            >
              {/* Day Number */}
              <span className="text-xs font-bold font-heading">{day}</span>

              {/* Slot Availability Indicator */}
              {!disabled && (
                <span
                  className={`text-[8px] leading-none px-1 py-0.5 rounded-full font-medium ${
                    active
                      ? 'bg-black/20 text-black font-bold'
                      : isFullyBooked
                      ? 'bg-red-500/10 text-red-500'
                      : 'bg-volt-green/10 text-volt-green'
                  }`}
                >
                  {isFullyBooked ? 'Full' : `${availableCount} Left`}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {errors.selectedDate && (
        <p className="text-xs text-orange-red font-semibold text-left mt-2">{errors.selectedDate}</p>
      )}
    </div>
  );
}
