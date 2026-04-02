import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { FuelPrice, Service } from '../types';
import { motion } from 'motion/react';
import { Fuel, Zap, ShieldCheck, Clock, ArrowRight, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import AIFuelAdvisor from '../components/AIFuelAdvisor';

export default function Home() {
  const [prices, setPrices] = useState<FuelPrice[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'fuelPrices'), orderBy('type'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const p = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FuelPrice));
      setPrices(p);
    }, (error) => {
      console.error("Error fetching fuel prices:", error);
    });

    const sq = query(collection(db, 'services'));
    const sunsubscribe = onSnapshot(sq, (snapshot) => {
      const s = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
      setServices(s.slice(0, 3)); // Only show top 3 on home
    }, (error) => {
      console.error("Error fetching services:", error);
    });

    return () => {
      unsubscribe();
      sunsubscribe();
    };
  }, []);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1567606401051-9289c92212a7?q=80&w=2070&auto=format&fit=crop"
            alt="Petrol Station"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-400 text-sm font-semibold mb-6 backdrop-blur-sm border border-blue-500/30">
              Trusted for over 25 years
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
              Fueling Your <br />
              <span className="text-blue-500">Next Adventure</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-lg">
              Premium quality fuel, exceptional service, and modern facilities to keep you and your vehicle moving forward.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-semibold transition-all flex items-center gap-2 group"
              >
                Explore Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold transition-all backdrop-blur-md border border-white/20"
              >
                Find Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fuel Prices Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Live Fuel Rates</h2>
            <p className="text-slate-500">Updated daily to provide you with the most accurate pricing.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-100 px-4 py-2 rounded-full">
            <Clock className="w-4 h-4" />
            Last updated: {prices.length > 0 ? new Date(prices[0].lastUpdated).toLocaleDateString() : 'Loading...'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {prices.length > 0 ? (
            prices.map((fuel) => (
              <motion.div
                key={fuel.id}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 rounded-2xl ${fuel.type.toLowerCase().includes('petrol') ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                    <Fuel className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Premium</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{fuel.type}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">₹{fuel.price.toFixed(2)}</span>
                  <span className="text-slate-500 font-medium">/L</span>
                </div>
              </motion.div>
            ))
          ) : (
            [1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 animate-pulse h-48"></div>
            ))
          )}
        </div>
      </section>

      {/* AI Advisor & Premium Experience */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <AIFuelAdvisor />
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Premium Experience</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              At FuelFlow, we combine traditional reliability with modern technology. Our AI-powered advisor helps you get the most out of every drop, while our state-of-the-art facilities ensure your vehicle is always in peak condition.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: ShieldCheck, title: 'Quality Assured', desc: 'Rigorous testing for engine longevity.' },
                { icon: Zap, title: 'EV Charging', desc: 'Ultra-fast charging for all electric models.' },
                { icon: Clock, title: '24/7 Service', desc: 'Always here for you, round the clock.' },
                { icon: MapPin, title: 'Easy Access', desc: 'Conveniently located on the main highway.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="p-3 bg-white rounded-2xl shadow-sm">
                    <item.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us (Dark Section) */}
      <section className="bg-slate-900 py-24 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-white mb-6">Why Choose FuelFlow?</h2>
            <p className="text-slate-400 text-lg">We go beyond just fuel. We provide a comprehensive experience designed for your convenience and vehicle's health.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: 'Quality Assured', desc: 'Every drop of fuel undergoes rigorous testing to ensure maximum performance and engine longevity.' },
              { icon: Zap, title: 'EV Charging', desc: 'Future-ready with ultra-fast EV charging stations supporting all major electric vehicle models.' },
              { icon: Clock, title: '24/7 Service', desc: 'We are always here for you. Our station operates round the clock with full security and assistance.' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 bg-blue-600/10 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-all duration-500">
                  <item.icon className="w-10 h-10 text-blue-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-2xl shadow-blue-600/20">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Need Assistance? <br />
              We're Just a Call Away.
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-white/90">
                <div className="p-3 bg-white/10 rounded-2xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-blue-200">Emergency Support</p>
                  <p className="text-xl font-bold">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white/90">
                <div className="p-3 bg-white/10 rounded-2xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-blue-200">Our Location</p>
                  <p className="text-xl font-bold">Main Highway, Sector 45, City</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-10">
            <Link
              to="/contact"
              className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl"
            >
              Get Directions
            </Link>
          </div>
          {/* Decorative circles */}
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
        </div>
      </section>
    </div>
  );
}
