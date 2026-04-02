import { useState } from 'react';
import { getFuelTips } from '../services/geminiService';
import { Sparkles, Car, Bike, Truck, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AIFuelAdvisor() {
  const [vehicle, setVehicle] = useState('Car');
  const [tips, setTips] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTips = async (type: string) => {
    setVehicle(type);
    setIsLoading(true);
    const result = await getFuelTips(type);
    setTips(result);
    setIsLoading(false);
  };

  return (
    <section className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-200 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <Sparkles className="w-32 h-32 text-blue-600" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-blue-50 rounded-2xl">
            <Sparkles className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">AI Fuel Advisor</h2>
        </div>

        <p className="text-slate-500 mb-8 max-w-lg">
          Get personalized maintenance and fuel-saving tips powered by AI. Select your vehicle type to begin.
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          {[
            { name: 'Car', icon: Car },
            { name: 'Bike', icon: Bike },
            { name: 'Truck', icon: Truck }
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => fetchTips(item.name)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold transition-all ${
                vehicle === item.name
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </button>
          ))}
        </div>

        <div className="min-h-[200px]">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-slate-50 rounded-xl animate-pulse"></div>
                ))}
              </motion.div>
            ) : tips.length > 0 ? (
              <motion.div
                key="tips"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                {tips.map((tip, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100"
                  >
                    <div className="mt-1">
                      <ChevronRight className="w-4 h-4 text-blue-600" />
                    </div>
                    <p className="text-slate-700 font-medium">{tip}</p>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 py-8">
                <p>Select a vehicle to get AI-powered tips</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
