import { useEffect, useState } from 'react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../firebase';
import { Service } from '../types';
import { motion } from 'motion/react';
import { Fuel, Zap, Droplets, Wind, ShoppingCart, Coffee, Car, ShieldCheck } from 'lucide-react';

const iconMap: Record<string, any> = {
  Fuel, Zap, Droplets, Wind, ShoppingCart, Coffee, Car, ShieldCheck
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'services'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const s = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
      setServices(s);
    }, (error) => {
      console.error("Error fetching services:", error);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-blue-600 py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-1/2 -left-1/4 w-full h-full bg-blue-500 rounded-full blur-[120px] opacity-50"
          ></motion.div>
          <div className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-blue-400 rounded-full blur-[120px] opacity-30"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
          >
            Comprehensive <span className="text-blue-200">Services</span>
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Everything you need for your journey, all in one place. We offer a wide range of facilities to ensure your vehicle stays in top condition.
          </p>
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px]"></div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.length > 0 ? (
            services.map((service, idx) => {
              const IconComponent = iconMap[service.icon] || Car;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all flex flex-col h-full"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-3xl flex items-center justify-center mb-8">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed flex-grow">{service.description}</p>
                </motion.div>
              );
            })
          ) : (
            // Skeleton loading
            [1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] border border-slate-200 animate-pulse h-64"></div>
            ))
          )}
        </div>
      </section>

      {/* Special Feature: EV Charging */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[40px] overflow-hidden flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-1/2 p-12 md:p-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 text-blue-400 text-sm font-bold mb-8 border border-blue-500/30">
              <Zap className="w-4 h-4" />
              Future of Mobility
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Ultra-Fast EV <br />
              Charging Station
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Our station is equipped with the latest DC fast chargers, supporting all major electric vehicle brands. Enjoy a coffee at our convenience store while your car charges in under 30 minutes.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-2xl font-bold text-white">60kW</p>
                <p className="text-sm text-slate-500">Max Output</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">CCS2</p>
                <p className="text-sm text-slate-500">Connector Type</p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 h-[400px] lg:h-full min-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2072&auto=format&fit=crop"
              alt="EV Charging"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
