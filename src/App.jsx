import Header from './components/Layout/Header';
import Hero from './components/Sections/Hero';
import Stats from './components/Sections/Stats';
import Features from './components/Sections/Features';
import Classes from './components/Sections/Classes';
import Trainers from './components/Sections/Trainers';
import Pricing from './components/Sections/Pricing';
import Testimonials from './components/Sections/Testimonials';
import BookingModal from './components/Booking/BookingModal';
import Footer from './components/Layout/Footer';

export default function App() {
  const aboutImage =
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=85';

  return (
    <div className="bg-background-primary text-typography-light min-h-screen flex flex-col font-sans antialiased selection:bg-volt-green selection:text-black">
      
      {/* Floating Glassmorphic Header */}
      <Header />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* High-Impact Hero Section */}
        <Hero />

        {/* Telemetry Multi-Column Stats with Animated Counters */}
        <Stats />

        {/* Timetable / Workouts Catalog */}
        <Features />

        {/* Core Engineered Disciplines Grid */}
        <Classes />

        {/* About Section & Founding Athlete Offer */}
        <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-t border-white/5">
          <div className="text-left space-y-6">
            <span className="text-orange-red font-heading text-xs uppercase tracking-widest block font-bold">ABOUT VOLT FIT</span>
            <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white leading-tight tracking-tight">
              SCIENTIFIC TRAINING. <br />
              <span className="text-volt-green">UNCOMPROMISING RESULTS.</span>
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              We don't believe in quick-fixes or comfortable routines. Our methods are rooted in progressive athletic programming, biometric optimization, and active physical recovery. Whether you seek explosive sports power or pure aesthetic definition, our facility equips you with state-of-the-art tools and real coaching accountability.
            </p>
            <div className="border border-white/5 bg-[#121217] rounded-2xl p-6 space-y-4">
              <div className="flex gap-4">
                <div className="text-volt-green text-xs font-black flex-shrink-0 mt-1.5">01</div>
                <div>
                  <h4 className="text-white font-heading font-bold text-sm uppercase">Elite Custom Programming</h4>
                  <p className="text-xs text-text-muted">Bi-weekly movement screens and active feedback adjustments.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-volt-green text-xs font-black flex-shrink-0 mt-1.5">02</div>
                <div>
                  <h4 className="text-white font-heading font-bold text-sm uppercase">High-Octane Recovery Pods</h4>
                  <p className="text-xs text-text-muted">Access to cold plunges, infrared saunas, and dynamic compression sleeves.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Glass Graphic Box */}
          <div className="relative h-[350px] md:h-[450px] w-full rounded-3xl overflow-hidden glass-card flex flex-col justify-end p-8 md:p-10 border border-white/10 shadow-glass-shadow">
            <img
              src={aboutImage}
              alt="Premium gym floor with strength machines and free weights"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            {/* Visual glow elements */}
            <div className="absolute top-0 right-0 w-52 h-52 bg-volt-green/20 rounded-full blur-[70px]" />
            <div className="absolute -bottom-10 -left-10 w-52 h-52 bg-orange-red/20 rounded-full blur-[70px]" />
            
            <div className="relative z-10 text-left space-y-4">
              <span className="text-[9px] bg-volt-green text-black font-heading font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider self-start inline-block shadow-volt-glow">
                Membership Special
              </span>
              <h3 className="font-heading font-black text-2xl md:text-3.5xl text-white uppercase tracking-tight leading-none">
                FOUNDING ATHLETE RATE
              </h3>
              <p className="text-xs text-text-muted leading-relaxed max-w-md">
                Join this month and lock in lifetime access for only $89/month. Includes unlimited HIIT, conditioning classes, and full gym access.
              </p>
            </div>
          </div>
        </section>

        {/* Master Coaches Profiles Grid */}
        <Trainers />

        {/* Comparative Membership Pricing Tiers */}
        <Pricing />

        {/* Athlete Transformation Stories Carousel */}
        <Testimonials />
        
      </main>

      {/* Appointment Scheduler Multi-Step Modal */}
      <BookingModal />

      {/* Footer Details */}
      <Footer />
      
    </div>
  );
}
