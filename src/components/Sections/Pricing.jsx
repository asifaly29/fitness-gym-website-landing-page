import { useState } from 'react';
import { motion } from 'framer-motion';
import { useBooking } from '../../context/BookingContext';
import { Check, ShieldAlert, HelpCircle } from 'lucide-react';

export default function Pricing() {
  const { openBooking } = useBooking();
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' | 'yearly'

  const plans = [
    {
      id: 'blueprint',
      name: 'The Blueprint',
      priceMonthly: 49,
      priceYearly: 39,
      tagline: 'Core Performance',
      description: 'Engineered for dedicated athletes seeking essential access to high-end barbell mechanics and conditioning zones.',
      features: [
        'Full facility access (Standard Hours)',
        'Access to strength & cardio zones',
        'Standard locker room & shower use',
        '1 bi-weekly physical assessment',
        'Progress tracking app integration'
      ],
      isPopular: false,
      colorHex: '#9CA3AF',
      btnText: 'Start Blueprint Training'
    },
    {
      id: 'elite-edge',
      name: 'The Elite Edge',
      priceMonthly: 89,
      priceYearly: 69,
      tagline: 'Athletic Optimization',
      description: 'Our most comprehensive plan. Perfect for high-intensity training, unlimited programming, and rapid recovery.',
      features: [
        '24/7 Full biometric access',
        'Unlimited specialty classes (HIIT, Strength, Flow)',
        'Elite recovery pods (Cold plunges, Infrared sauna)',
        '4 Master coach programming modules / month',
        'Monthly InBody bio-impedance composition scans',
        '10% Discount at the energy lounge fuel bar'
      ],
      isPopular: true,
      colorHex: '#39FF14',
      btnText: 'Claim The Elite Edge'
    },
    {
      id: 'ultimate-legacy',
      name: 'The Ultimate Legacy',
      priceMonthly: 149,
      priceYearly: 119,
      tagline: 'Unlimited Athlete Profile',
      description: 'A bespoke VIP coaching system providing tailored biological tracking, unlimited nutrition, and personal accountability.',
      features: [
        'All Elite Edge privileges included',
        '1-on-1 Dedicated master coach supervision',
        '100% Customized biological & nutritional design',
        'Daily gear laundry + private secured locker',
        'Unlimited energy lounge protein blends',
        'VIP access to master athlete seminars & workshops'
      ],
      isPopular: false,
      colorHex: '#FF4500',
      btnText: 'Secure Your Legacy'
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
    <section id="pricing" className="relative py-24 px-6 md:px-12 bg-background-primary overflow-hidden border-t border-white/5">
      {/* Decorative glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-volt-green/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-orange-red/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Title Block with dynamic Billing Toggle */}
        <div className="flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
          <div className="space-y-3">
            <span className="text-orange-red font-heading text-xs font-bold uppercase tracking-widest block">MEMBERSHIP ARCHITECTURE</span>
            <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white tracking-tight">
              INVEST IN YOUR <span className="text-volt-green">POWER</span>
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              Transparent, biological value. No contracts, no administrative fees. Cancel or upgrade your conditioning system at any time.
            </p>
          </div>

          {/* Premium Selector Toggle */}
          <div className="flex items-center space-x-4 bg-background-card/90 border border-white/10 rounded-full p-1.5 backdrop-blur-md shadow-glass-shadow">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-white text-black font-extrabold shadow-md'
                  : 'text-text-muted hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`relative px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 flex items-center space-x-1.5 ${
                billingPeriod === 'yearly'
                  ? 'bg-volt-green text-black font-extrabold shadow-volt-glow'
                  : 'text-text-muted hover:text-white'
              }`}
            >
              <span>Yearly Access</span>
              <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase ${
                billingPeriod === 'yearly' ? 'bg-black text-volt-green' : 'bg-volt-green/20 text-volt-green'
              }`}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                borderColor: plan.isPopular ? '#39FF14' : 'rgba(255, 255, 255, 0.15)',
                boxShadow: plan.isPopular
                  ? '0 30px 60px -15px rgba(57, 255, 20, 0.3), 0 0 0 1px rgba(57, 255, 20, 0.4)'
                  : '0 30px 60px -15px rgba(0, 0, 0, 0.5)'
              }}
              className={`relative rounded-3xl p-8 md:p-10 flex flex-col justify-between transition-all duration-500 overflow-hidden text-left border ${
                plan.isPopular 
                  ? 'bg-background-card/90 border-volt-green shadow-volt-glow' 
                  : 'bg-background-card/40 border-white/5 backdrop-blur-md'
              }`}
            >
              {/* Highlight background elements for popular plan */}
              {plan.isPopular && (
                <>
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-volt-green/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute top-0 right-0 bg-volt-green text-black font-heading font-black text-[9px] uppercase tracking-widest px-5 py-2.5 rounded-bl-2xl shadow-md z-10 animate-pulse-volt">
                    Most Popular
                  </div>
                </>
              )}

              {/* Upper Section */}
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-black text-orange-red tracking-widest block">
                    {plan.tagline}
                  </span>
                  <h3 className="font-heading font-black text-2xl md:text-3xl text-white uppercase tracking-tight mt-1">
                    {plan.name}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed mt-2 h-[48px] overflow-hidden">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-6 border-y border-white/5 flex items-baseline space-x-2">
                  <span className="text-4xl md:text-5xl font-heading font-black text-white">
                    ${billingPeriod === 'monthly' ? plan.priceMonthly : plan.priceYearly}
                  </span>
                  <span className="text-sm text-text-muted uppercase font-semibold">
                    / Month
                  </span>
                  {billingPeriod === 'yearly' && (
                    <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-volt-green font-bold uppercase ml-2">
                      Billed Annually
                    </span>
                  )}
                </div>

                {/* Features Checklist */}
                <div className="space-y-4 pt-2">
                  <span className="text-[10px] font-heading font-black uppercase text-white/50 tracking-wider block">
                    WHAT'S INCLUDED:
                  </span>
                  <ul className="space-y-3.5 text-xs text-text-muted">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3 group/item">
                        <div className={`p-0.5 rounded-full mt-0.5 flex-shrink-0 ${
                          plan.isPopular ? 'bg-volt-green/20 text-volt-green' : 'bg-white/10 text-white'
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-relaxed group-hover/item:text-text-light transition-colors">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Lower Section (Action CTA) */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <button
                  onClick={openBooking}
                  className={`w-full py-4 px-6 rounded-2xl font-heading font-black text-xs uppercase tracking-widest transition-all duration-300 ${
                    plan.isPopular
                      ? 'bg-volt-green text-black hover:bg-white hover:shadow-volt-glow-hover'
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white'
                  }`}
                >
                  {plan.btnText}
                </button>
                <div className="flex items-center justify-center space-x-1.5 mt-4 text-[10px] text-text-muted">
                  <HelpCircle className="w-3 h-3 text-white/30" />
                  <span>No hidden setup fees. Risk-free cancellation.</span>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Bottom trust banner */}
        <div className="max-w-4xl mx-auto glass-card border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between text-left space-y-4 md:space-y-0 md:space-x-8">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-xl bg-orange-red/10 border border-orange-red/20 text-orange-red">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm uppercase text-white">100% SATISFACTION CALIBRATION ASSURANCE</h4>
              <p className="text-xs text-text-muted mt-1 leading-relaxed">
                If you do not see biometric results (fat loss, strength gain, VO2 Max improvement) in your first 30 days, we return your membership investment completely.
              </p>
            </div>
          </div>
          <button 
            onClick={openBooking}
            className="flex-shrink-0 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white transition-all text-white font-heading font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl"
          >
            Read Our Policy
          </button>
        </div>

      </div>
    </section>
  );
}
