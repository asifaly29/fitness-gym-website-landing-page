import { useState, useEffect, useRef } from 'react';
import { useBooking } from '../../context/BookingContext';
import CalendarView from './CalendarView';
import TimeSlotSelector from './TimeSlotSelector';
import BookingForm from './BookingForm';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Trophy, Calendar as CalendarIcon, Clock, Sparkles } from 'lucide-react';

export default function BookingModal() {
  const {
    isBookingOpen,
    currentStep,
    selectedDate,
    selectedTimeSlot,
    completedBooking,
    closeBooking,
    nextStep,
    prevStep,
    confirmBooking,
    resetBooking,
  } = useBooking();

  const [direction, setDirection] = useState(1);
  const prevStepRef = useRef(currentStep);

  useEffect(() => {
    if (currentStep > prevStepRef.current) {
      setDirection(1);
    } else {
      setDirection(-1);
    }
    prevStepRef.current = currentStep;
  }, [currentStep]);

  if (!isBookingOpen) return null;

  // Determine modal width based on step
  const maxWidthClass = currentStep === 1 ? 'max-w-4xl' : 'max-w-lg';

  const stepVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: 'easeOut' }
    },
    exit: (dir) => ({
      x: dir < 0 ? 50 : -50,
      opacity: 0,
      transition: { duration: 0.2, ease: 'easeIn' }
    })
  };

  const drawCheckmark = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: 0.2, type: "spring", duration: 1.2, bounce: 0 },
        opacity: { delay: 0.2, duration: 0.01 }
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            resetBooking();
            closeBooking();
          }}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", duration: 0.5 }}
          className={`glass-card w-full ${maxWidthClass} rounded-3xl overflow-hidden relative z-10 flex flex-col border border-white/10 shadow-glass-shadow`}
        >
          
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#0D0D11]/90">
            <div>
              <h3 className="font-heading font-black text-xl text-white tracking-tight uppercase flex items-center space-x-2">
                {currentStep === 1 && (
                  <>
                    <CalendarIcon className="w-5 h-5 text-volt-green" />
                    <span>Select Date & Time</span>
                  </>
                )}
                {currentStep === 2 && (
                  <>
                    <Sparkles className="w-5 h-5 text-volt-green" />
                    <span>Athlete Registration</span>
                  </>
                )}
                {currentStep === 3 && (
                  <>
                    <Trophy className="w-5 h-5 text-volt-green" />
                    <span>Session Confirmed</span>
                  </>
                )}
              </h3>
              <p className="text-xs text-text-muted mt-0.5">
                {currentStep === 1 && 'Step 1 of 3: Reserve your premium coaching slot'}
                {currentStep === 2 && 'Step 2 of 3: Enter your details & target fitness goal'}
                {currentStep === 3 && 'Step 3 of 3: Your physical training pass is ready'}
              </p>
            </div>
            
            <button
              onClick={() => {
                resetBooking();
                closeBooking();
              }}
              className="text-text-muted hover:text-white transition-colors w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentStep}
                custom={direction}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                {/* STEP 1 */}
                {currentStep === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <CalendarView />
                    <TimeSlotSelector />
                  </div>
                )}

                {/* STEP 2 */}
                {currentStep === 2 && (
                  <BookingForm />
                )}

                {/* STEP 3 */}
                {currentStep === 3 && completedBooking && (
                  <div className="flex flex-col items-center space-y-6 py-4">
                    
                    {/* Drawing Checkmark with breathing ring */}
                    <div className="w-20 h-20 bg-volt-green/10 rounded-full border border-volt-green/20 flex items-center justify-center success-glow">
                      <svg
                        className="w-14 h-14"
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="44"
                          stroke="#39FF14"
                          strokeWidth="4"
                          strokeLinecap="round"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ 
                            scale: [1, 1.05, 1],
                            opacity: 1,
                          }}
                          transition={{
                            scale: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                            opacity: { duration: 0.5 }
                          }}
                        />
                        <motion.path
                          d="M30 52 L45 67 L70 37"
                          stroke="#39FF14"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={drawCheckmark}
                          initial="hidden"
                          animate="visible"
                        />
                      </svg>
                    </div>

                    <div className="text-center space-y-1.5">
                      <h4 className="font-heading font-black text-2xl text-white uppercase tracking-tight">
                        YOU ARE READY TO TRAIN!
                      </h4>
                      <p className="text-xs text-text-muted max-w-xs mx-auto">
                        Your coaching reservation was processed successfully. Print or present this ticket pass at the front desk.
                      </p>
                    </div>

                    {/* Premium Receipt Details Card */}
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.3 }}
                      className="w-full bg-[#121217] border border-white/5 rounded-3xl p-6 text-left relative overflow-hidden shadow-2xl"
                    >
                      {/* Ticket Notch decorations */}
                      <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#0A0A0B] border-r border-white/5 transform -translate-y-1/2" />
                      <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#0A0A0B] border-l border-white/5 transform -translate-y-1/2" />

                      {/* Header Logo or Status */}
                      <div className="flex items-center justify-between pb-4 border-b border-white/5">
                        <span className="font-heading font-black text-xs text-volt-green tracking-widest uppercase">
                          VOLT PREMIUM PASS
                        </span>
                        <span className="bg-volt-green/10 border border-volt-green/20 px-2.5 py-0.5 rounded-full text-[9px] font-heading font-bold text-volt-green tracking-wider">
                          ACTIVE
                        </span>
                      </div>

                      {/* Info grid */}
                      <div className="grid grid-cols-2 gap-4 py-4">
                        <div className="space-y-1">
                          <span className="text-[10px] text-text-muted uppercase font-heading font-bold">Booking ID</span>
                          <p className="text-xs font-mono font-bold text-volt-green tracking-wide">{completedBooking.id}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-text-muted uppercase font-heading font-bold">Athlete Name</span>
                          <p className="text-xs font-semibold text-white truncate">{completedBooking.name}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-text-muted uppercase font-heading font-bold">Date</span>
                          <p className="text-xs font-semibold text-white flex items-center space-x-1">
                            <CalendarIcon className="w-3 h-3 text-volt-green" />
                            <span>{completedBooking.date}</span>
                          </p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-text-muted uppercase font-heading font-bold">Session Time</span>
                          <p className="text-xs font-semibold text-white flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-volt-green" />
                            <span className="uppercase">{completedBooking.timeSlot}</span>
                          </p>
                        </div>
                      </div>

                      {/* Dotted border split */}
                      <div className="border-t-2 border-dashed border-white/10 my-2" />

                      {/* Goal & Profile Info */}
                      <div className="py-4 space-y-3">
                        <div className="space-y-1">
                          <span className="text-[10px] text-text-muted uppercase font-heading font-bold">Target Fitness Goal</span>
                          <p className="text-xs font-black text-white uppercase tracking-wide">{completedBooking.fitnessGoal}</p>
                        </div>

                        {completedBooking.personalGoalDetails && (
                          <div className="space-y-1">
                            <span className="text-[10px] text-text-muted uppercase font-heading font-bold">Personalized Focus</span>
                            <p className="text-xs text-text-light italic line-clamp-2">"{completedBooking.personalGoalDetails}"</p>
                          </div>
                        )}

                        <div className="space-y-1 text-xs">
                          <span className="text-[10px] text-text-muted uppercase font-heading font-bold block mb-0.5">Contact Credentials</span>
                          <p className="text-[11px] text-text-muted leading-relaxed">
                            {completedBooking.email} <br /> {completedBooking.phone}
                          </p>
                        </div>

                        {completedBooking.nutritionAdvice && (
                          <div className="bg-volt-green/5 border border-volt-green/10 rounded-xl p-2.5 flex items-start space-x-2">
                            <span className="text-[10px] bg-volt-green/20 text-volt-green font-bold px-1.5 py-0.5 rounded leading-none mt-0.5">VIP</span>
                            <p className="text-[10px] text-volt-green font-semibold leading-snug">
                              Includes 10-minute custom post-session nutritional layout advisor session.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Mock Barcode Stub */}
                      <div className="flex flex-col items-center justify-center pt-4 space-y-1.5 border-t border-white/5">
                        <div className="h-9 flex items-center space-x-[2.5px] opacity-75">
                          {[2, 1, 3, 1, 4, 1, 2, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 2, 3, 2, 1, 3].map((w, idx) => (
                            <div key={idx} className="bg-white/80 h-full" style={{ width: `${w}px` }} />
                          ))}
                        </div>
                        <span className="text-[8px] font-mono text-text-muted tracking-widest uppercase">
                          {completedBooking.id}-VOLTFIT
                        </span>
                      </div>

                    </motion.div>

                    {/* Athlete checklist reminder */}
                    <div className="text-[11px] text-text-muted leading-relaxed max-w-sm text-center bg-white/5 border border-white/10 rounded-2xl p-3.5 space-y-1">
                      <p className="font-bold text-white uppercase tracking-wider text-[10px] flex items-center justify-center space-x-1">
                        <span>Athlete Guidelines</span>
                      </p>
                      <p>
                        Please arrive <strong className="text-volt-green">10 minutes prior</strong> to your scheduled slot in gym apparel. Lockers, fresh towels, and power recovery juices are provided on-site.
                      </p>
                    </div>

                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          <div className="p-6 border-t border-white/5 bg-[#0D0D11]/90 flex items-center justify-between">
            {currentStep === 1 && (
              <>
                <button
                  onClick={() => {
                    resetBooking();
                    closeBooking();
                  }}
                  className="text-text-muted hover:text-white text-xs font-heading font-bold uppercase transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={nextStep}
                  disabled={!selectedDate || !selectedTimeSlot}
                  className={`btn-volt px-6 py-3 rounded-full text-xs font-heading font-bold flex items-center space-x-1.5 cursor-pointer ${
                    (!selectedDate || !selectedTimeSlot)
                      ? 'opacity-40 cursor-not-allowed hover:bg-volt-green hover:text-black hover:shadow-none'
                      : ''
                  }`}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            {currentStep === 2 && (
              <>
                <button
                  onClick={prevStep}
                  className="text-text-muted hover:text-white text-xs font-heading font-bold uppercase transition-colors flex items-center space-x-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  onClick={confirmBooking}
                  className="btn-volt px-6 py-3 rounded-full text-xs font-heading font-bold flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>Confirm Booking</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            {currentStep === 3 && (
              <button
                onClick={() => {
                  resetBooking();
                  closeBooking();
                }}
                className="w-full btn-orange py-3.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider cursor-pointer"
              >
                Close & Dismiss Pass
              </button>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
