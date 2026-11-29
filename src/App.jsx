import { useState } from 'react';
import { Dumbbell, Menu, X, Flame, HeartPulse, Zap, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Free 3-Day Trial');

  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmiResult, setBmiResult] = useState(null);

  const navigateTo = (page) => {
    setActivePage(page);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const calculateBMI = (e) => {
    e.preventDefault();
    if (!weight || !height || weight <= 0 || height <= 0) return;
    const hMeters = height / 100;
    const bmi = (weight / (hMeters * hMeters)).toFixed(1);
    let advice = '';

    if (bmi < 18.5) advice = 'Underweight — Muscle Gain & Strength Plan recommended.';
    else if (bmi < 24.9) advice = 'Normal Weight — Balanced Fitness & Conditioning recommended.';
    else advice = 'Overweight — HIIT & Fat Burn Program recommended.';

    setBmiResult({ score: bmi, advice });
  };

  const openBooking = (planName) => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you! Your request for "${selectedPlan}" has been received. Our trainer will call you soon.`);
    setModalOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'programs', label: 'Programs' },
    { id: 'bmi', label: 'BMI Check' },
    { id: 'pricing', label: 'Pricing' },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col justify-between">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800 px-6 md:px-16 py-4 flex justify-between items-center">
        <button onClick={() => navigateTo('home')} className="flex items-center gap-2 text-2xl font-extrabold tracking-wider cursor-pointer">
          <Dumbbell className="text-lime-400 w-7 h-7" />
          <span>IRON<span className="text-lime-400">PULSE</span></span>
        </button>

        <ul className="hidden md:flex gap-8 font-medium">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => navigateTo(item.id)}
                className={`cursor-pointer transition ${activePage === item.id ? 'text-lime-400 font-bold' : 'text-neutral-300 hover:text-lime-400'}`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button onClick={() => openBooking('Free 3-Day Trial')} className="hidden md:inline-block bg-lime-400 text-black font-bold px-5 py-2.5 rounded-lg hover:bg-lime-500 transition cursor-pointer">
          Free Trial
        </button>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-neutral-900 border-b border-neutral-800 px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`text-left ${activePage === item.id ? 'text-lime-400 font-bold' : 'text-neutral-300'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* PAGE 1: HOME */}
        {activePage === 'home' && (
          <header className="relative min-h-[82vh] flex items-center px-6 md:px-16 bg-cover bg-center"
            style={{ backgroundImage: "linear-gradient(to right, rgba(10,10,10,0.92), rgba(10,10,10,0.5)), url('https://unsplash.com')" }}>
            <div className="max-w-2xl">
              <span className="text-lime-400 font-bold tracking-widest uppercase text-sm">#1 Fitness Club in Town</span>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-2 mb-5">
                TRANSFORM YOUR BODY, <span className="text-lime-400">OWN YOUR STRENGTH</span>
              </h1>
              <p className="text-neutral-300 text-lg mb-8">
                World-class equipment, certified trainers, and high-energy workouts built to push your limits.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => openBooking('Free 3-Day Trial')} className="bg-lime-400 text-black font-bold px-7 py-3.5 rounded-lg hover:bg-lime-500 transition cursor-pointer">
                  Start Free Trial
                </button>
                <button onClick={() => navigateTo('programs')} className="border border-neutral-600 hover:border-lime-400 text-white font-semibold px-7 py-3.5 rounded-lg transition cursor-pointer">
                  Explore Programs
                </button>
              </div>
            </div>
          </header>
        )}
        {/* PAGE 2: PROGRAMS */}
        {activePage === 'programs' && (
          <section className="py-20 px-6 md:px-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4">
              OUR <span className="text-lime-400">PROGRAMS</span>
            </h2>
            <p className="text-neutral-400 text-center max-w-xl mx-auto mb-12">
              Choose a training style tailored to your body goals and fitness level.
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-neutral-900 border border-neutral-800 hover:border-lime-400 p-8 rounded-2xl transition">
                <Flame className="text-lime-400 w-10 h-10 mb-4" />
                <h3 className="text-xl font-bold mb-3">Strength & Hypertrophy</h3>
                <p className="text-neutral-400 leading-relaxed">Heavy lifting, free weights, and progressive overload training to build lean muscle.</p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 hover:border-lime-400 p-8 rounded-2xl transition">
                <HeartPulse className="text-lime-400 w-10 h-10 mb-4" />
                <h3 className="text-xl font-bold mb-3">HIIT & Fat Burn</h3>
                <p className="text-neutral-400 leading-relaxed">High-intensity interval cardio sessions designed to maximize calorie burn and stamina.</p>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 hover:border-lime-400 p-8 rounded-2xl transition">
                <Zap className="text-lime-400 w-10 h-10 mb-4" />
                <h3 className="text-xl font-bold mb-3">CrossFit & Mobility</h3>
                <p className="text-neutral-400 leading-relaxed">Functional athletic movements to boost core strength, flexibility, and endurance.</p>
              </div>
            </div>
          </section>
        )}

        {/* PAGE 3: BMI CALCULATOR */}
        {activePage === 'bmi' && (
          <section className="py-20 px-6 md:px-16">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                CHECK YOUR <span className="text-lime-400">BMI</span>
              </h2>
              <p className="text-neutral-400 mb-8">Enter your weight and height to get a personalized fitness recommendation.</p>
              
              <form onSubmit={calculateBMI} className="flex flex-col gap-4">
                <input type="number" placeholder="Weight in kg (e.g. 72)" value={weight} onChange={(e) => setWeight(e.target.value)}
                  className="bg-neutral-900 border border-neutral-700 focus:border-lime-400 outline-none p-4 rounded-xl text-white" required />
                <input type="number" placeholder="Height in cm (e.g. 175)" value={height} onChange={(e) => setHeight(e.target.value)}
                  className="bg-neutral-900 border border-neutral-700 focus:border-lime-400 outline-none p-4 rounded-xl text-white" required />
                <button type="submit" className="bg-lime-400 text-black font-bold py-3.5 rounded-xl hover:bg-lime-500 transition cursor-pointer">
                  Calculate BMI
                </button>
              </form>

              {bmiResult && (
                <div className="mt-6 p-5 bg-neutral-900 border border-lime-400/50 rounded-xl">
                  <p className="text-2xl font-extrabold text-lime-400">Your BMI: {bmiResult.score}</p>
                  <p className="text-neutral-300 mt-1">{bmiResult.advice}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* PAGE 4: PRICING */}
        {activePage === 'pricing' && (
          <section className="py-20 px-6 md:px-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4">
              MEMBERSHIP <span className="text-lime-400">PLANS</span>
            </h2>
            <p className="text-neutral-400 text-center max-w-xl mx-auto mb-12">
              Flexible monthly plans with zero hidden charges.
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { name: 'Basic', price: 'Rs. 3,500', features: ['Full Gym Access', 'Locker Facility', 'Free Wi-Fi'], featured: false },
                { name: 'Pro Fitness', price: 'Rs. 6,000', features: ['All Basic Features', 'Group HIIT Classes', 'Monthly Diet Chart'], featured: true },
                { name: 'VIP Coaching', price: 'Rs. 12,000', features: ['1-on-1 Personal Trainer', 'Custom Workout & Diet', 'Sauna & Recovery'], featured: false }
              ].map((plan) => (
                <div key={plan.name} className={`bg-neutral-900 p-8 rounded-2xl border ${plan.featured ? 'border-2 border-lime-400' : 'border-neutral-800'}`}>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <div className="text-3xl font-extrabold my-4">{plan.price}<span className="text-sm text-neutral-400 font-normal">/month</span></div>
                  <ul className="space-y-3 text-neutral-300 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <CheckCircle2 className="text-lime-400 w-5 h-5" /> {feat}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => openBooking(plan.name)}
                    className={`w-full py-3 rounded-xl font-bold transition cursor-pointer ${plan.featured ? 'bg-lime-400 text-black hover:bg-lime-500' : 'border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black'}`}>
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 py-8 text-center text-neutral-500 text-sm">
        © 2026 IronPulse Fitness Club. Built with React & Tailwind CSS.
      </footer>

      {/* Booking Modal Popup */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-700 p-8 rounded-2xl max-w-md w-full relative">
            <button onClick={() => setModalOpen(false)} className="absolute right-5 top-5 text-neutral-400 hover:text-white">
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold mb-1">Book Your Spot</h3>
            <p className="text-lime-400 text-sm font-medium mb-6">Selected: {selectedPlan}</p>
            <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
              <input type="text" placeholder="Full Name" required className="bg-neutral-950 border border-neutral-700 p-3.5 rounded-xl text-white outline-none focus:border-lime-400" />
              <input type="tel" placeholder="Phone Number (03XX-XXXXXXX)" required className="bg-neutral-950 border border-neutral-700 p-3.5 rounded-xl text-white outline-none focus:border-lime-400" />
              <button type="submit" className="bg-lime-400 text-black font-bold py-3.5 rounded-xl hover:bg-lime-500 transition cursor-pointer">
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
