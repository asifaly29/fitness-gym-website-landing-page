/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

// Define the context
const BookingContext = createContext();

// Default time slots for booking
const DEFAULT_TIME_SLOTS = [
  '06:00 AM',
  '07:00 AM',
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM'
];

export const BookingProvider = ({ children }) => {
  // Booking modal visibility
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Booking Flow Step: 
  // 1: Select Date & Time
  // 2: Complete Personal Info & Fitness Goal
  // 3: Booking Success/Confirmation Screen
  const [currentStep, setCurrentStep] = useState(1);

  // Selected date (formatted as YYYY-MM-DD)
  const [selectedDate, setSelectedDate] = useState('');

  // Selected time slot
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');

  // User details
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    fitnessGoal: 'General Fitness', // default value
  });

  // Completed booking details (saved upon successful confirmation)
  const [completedBooking, setCompletedBooking] = useState(null);

  // Simulated booked slots database (to demonstrate slot availability)
  const [bookedSlots, setBookedSlots] = useState({});

  // Error state for validation messages
  const [errors, setErrors] = useState({});

  // Reset booking state
  const resetBooking = () => {
    setCurrentStep(1);
    setSelectedDate('');
    setSelectedTimeSlot('');
    setUserData({
      name: '',
      email: '',
      phone: '',
      fitnessGoal: 'General Fitness',
    });
    setCompletedBooking(null);
    setErrors({});
  };

  // Open modal
  const openBooking = () => {
    setIsBookingOpen(true);
  };

  // Close modal
  const closeBooking = () => {
    setIsBookingOpen(false);
  };

  // Handle input changes for user details
  const updateUserData = (fields) => {
    setUserData((prev) => {
      const updated = { ...prev, ...fields };
      // Clear specific error when user updates a field
      if (errors) {
        const newErrors = { ...errors };
        Object.keys(fields).forEach((key) => {
          delete newErrors[key];
        });
        setErrors(newErrors);
      }
      return updated;
    });
  };

  // Validate fields for a given step
  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!selectedDate) {
        newErrors.selectedDate = 'Please select a date for your session.';
      } else {
        // Prevent booking in the past
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const bookingDate = new Date(selectedDate);
        if (bookingDate < today) {
          newErrors.selectedDate = 'You cannot book sessions in the past.';
        }
      }

      if (!selectedTimeSlot) {
        newErrors.selectedTimeSlot = 'Please select a preferred time slot.';
      }
    }

    if (step === 2) {
      if (!userData.name.trim()) {
        newErrors.name = 'Full name is required.';
      } else if (userData.name.trim().length < 2) {
        newErrors.name = 'Name must be at least 2 characters.';
      }

      // Simple email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!userData.email.trim()) {
        newErrors.email = 'Email address is required.';
      } else if (!emailRegex.test(userData.email)) {
        newErrors.email = 'Please enter a valid email address.';
      }

      // Simple phone validation (10+ digits or basic tel format)
      const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
      if (!userData.phone.trim()) {
        newErrors.phone = 'Phone number is required.';
      } else if (!phoneRegex.test(userData.phone.trim())) {
        newErrors.phone = 'Please enter a valid phone number.';
      }

      if (!userData.fitnessGoal) {
        newErrors.fitnessGoal = 'Please select a fitness goal.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Go to next step in the flow
  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep === 1) {
        setCurrentStep(2);
      }
    }
  };

  // Go back to previous step
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Confirm booking and save success details
  const confirmBooking = () => {
    if (validateStep(2)) {
      // Record this booking locally so we can mark it "taken"
      const slotKey = `${selectedDate}_${selectedTimeSlot}`;
      setBookedSlots((prev) => ({
        ...prev,
        [slotKey]: true,
      }));

      // Generate a mock booking ID
      const bookingId = 'FIT-' + Math.floor(100000 + Math.random() * 900000);

      // Save summary
      const bookingSummary = {
        id: bookingId,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        ...userData,
        timestamp: new Date().toISOString(),
      };

      setCompletedBooking(bookingSummary);
      setCurrentStep(3);
    }
  };

  // Get available slots for the selected date
  const getAvailableSlots = (date) => {
    if (!date) return [];
    // Filter out slots that have already been booked
    return DEFAULT_TIME_SLOTS.map((slot) => {
      const slotKey = `${date}_${slot}`;
      return {
        time: slot,
        isAvailable: !bookedSlots[slotKey],
      };
    });
  };

  return (
    <BookingContext.Provider
      value={{
        isBookingOpen,
        currentStep,
        selectedDate,
        selectedTimeSlot,
        userData,
        completedBooking,
        errors,
        openBooking,
        closeBooking,
        setSelectedDate,
        setSelectedTimeSlot,
        updateUserData,
        nextStep,
        prevStep,
        confirmBooking,
        resetBooking,
        getAvailableSlots: () => getAvailableSlots(selectedDate),
        defaultTimeSlots: DEFAULT_TIME_SLOTS,
        bookedSlots,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

// Custom hook to consume the booking context
export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
