import { useState, useEffect } from 'react';
import { 
  auth, 
  db, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  collection, 
  onSnapshot, 
  doc, 
  updateDoc, 
  addDoc, 
  query, 
  orderBy, 
  deleteDoc 
} from '../firebase';
import { FuelPrice, StationInfo, ContactSubmission, Service } from '../types';
import { motion } from 'motion/react';
import { LogIn, LogOut, Fuel, Info, MessageSquare, Plus, Trash2, Save, Database, CheckCircle2 } from 'lucide-react';

const ADMIN_EMAIL = 'sharath@metromindz.com';

export default function Admin() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    return auth.onAuthStateChanged((u: any) => {
      setUser(u);
    });
  }, []);
  const [prices, setPrices] = useState<FuelPrice[]>([]);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [stationInfo, setStationInfo] = useState<StationInfo | null>(null);
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    if (user?.email === ADMIN_EMAIL) {
      const unsubPrices = onSnapshot(query(collection(db, 'fuelPrices'), orderBy('type')), (snap) => {
        setPrices(snap.docs.map(d => ({ id: d.id, ...d.data() } as FuelPrice)));
      });
      const unsubSubmissions = onSnapshot(query(collection(db, 'contactSubmissions'), orderBy('timestamp', 'desc')), (snap) => {
        setSubmissions(snap.docs.map(d => ({ id: d.id, ...d.data() } as ContactSubmission)));
      });
      const unsubInfo = onSnapshot(doc(db, 'stationInfo', 'main'), (snap) => {
        if (snap.exists()) setStationInfo(snap.data() as StationInfo);
      });

      return () => {
        unsubPrices();
        unsubSubmissions();
        unsubInfo();
      };
    }
  }, [user]);

  const handleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider);
  };

  const handleLogout = () => signOut(auth);

  const updatePrice = async (id: string, newPrice: number) => {
    await updateDoc(doc(db, 'fuelPrices', id), {
      price: newPrice,
      lastUpdated: new Date().toISOString()
    });
  };

  const deleteSubmission = async (id: string) => {
    await deleteDoc(doc(db, 'contactSubmissions', id));
  };

  const seedData = async () => {
    setIsSeeding(true);
    try {
      // Seed Fuel Prices
      const fuelData = [
        { type: 'Petrol', price: 102.45, lastUpdated: new Date().toISOString() },
        { type: 'Diesel', price: 94.20, lastUpdated: new Date().toISOString() },
        { type: 'Power Petrol', price: 108.10, lastUpdated: new Date().toISOString() },
        { type: 'EV Charging', price: 15.00, lastUpdated: new Date().toISOString() }
      ];
      for (const f of fuelData) {
        await addDoc(collection(db, 'fuelPrices'), f);
      }

      // Seed Services
      const serviceData = [
        { title: 'Premium Fuel', description: 'High-octane petrol and low-sulfur diesel for better engine health.', icon: 'Fuel' },
        { title: 'EV Charging', description: 'Fast DC charging stations for all electric vehicles.', icon: 'Zap' },
        { title: 'Air & Nitrogen', description: 'Free digital air filling and premium nitrogen for tires.', icon: 'Wind' },
        { title: 'Oil Change', description: 'Professional lubricant and engine oil replacement services.', icon: 'Droplets' },
        { title: 'Convenience Store', description: '24/7 snacks, beverages, and essential travel items.', icon: 'ShoppingCart' },
        { title: 'Car Wash', description: 'Quick and thorough exterior cleaning for your vehicle.', icon: 'Car' }
      ];
      for (const s of serviceData) {
        await addDoc(collection(db, 'services'), s);
      }

      // Seed Station Info
      await addDoc(collection(db, 'stationInfo'), {
        name: 'FuelFlow Petrol Bunk',
        affiliation: 'Indian Oil Corporation',
        address: 'Main Highway, Sector 45, City, State 110001',
        phone: '+91 98765 43210',
        email: 'info@fuelflow.com'
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsSeeding(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[40px] border border-slate-200 shadow-2xl text-center max-w-md w-full"
        >
          <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <LogIn className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Admin Portal</h1>
          <p className="text-slate-500 mb-10 leading-relaxed">
            Please sign in with your authorized Google account to access the management dashboard.
          </p>
          <button
            onClick={handleLogin}
            className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="Google" />
            Sign in with Google
          </button>
        </motion.div>
      </div>
    );
  }

  if (user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-slate-600 mb-8">You do not have administrative privileges. Please contact the system administrator.</p>
          <button onClick={handleLogout} className="text-blue-600 font-bold hover:underline">Sign Out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500">Welcome back, {user.displayName}</p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={seedData}
            disabled={isSeeding}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Database className="w-5 h-5" />
            {isSeeding ? 'Seeding...' : 'Seed Initial Data'}
          </button>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl font-semibold transition-all flex items-center gap-2"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Fuel Prices Management */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <Fuel className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-900">Fuel Rates</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {prices.map((fuel) => (
                <div key={fuel.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">{fuel.type}</p>
                  <div className="flex items-center gap-4">
                    <div className="relative flex-grow">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                      <input
                        type="number"
                        step="0.01"
                        defaultValue={fuel.price}
                        onBlur={(e) => updatePrice(fuel.id, parseFloat(e.target.value))}
                        className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 outline-none transition-all font-bold text-xl"
                      />
                    </div>
                    <div className="p-3 bg-blue-600 text-white rounded-xl">
                      <Save className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Submissions */}
          <section className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <MessageSquare className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-900">Recent Submissions</h2>
            </div>
            <div className="space-y-4">
              {submissions.length > 0 ? (
                submissions.map((sub) => (
                  <div key={sub.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{sub.name}</span>
                        <span className="text-xs text-slate-400">• {new Date(sub.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-blue-600 font-medium">{sub.email}</p>
                      <p className="text-slate-600 mt-2 leading-relaxed">{sub.message}</p>
                    </div>
                    <button
                      onClick={() => sub.id && deleteSubmission(sub.id)}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-center py-12 text-slate-400 italic">No submissions yet.</p>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <section className="bg-blue-600 p-8 rounded-[40px] text-white shadow-xl shadow-blue-600/20">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Info className="w-5 h-5" />
              Quick Stats
            </h2>
            <div className="space-y-6">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                <p className="text-blue-200 text-sm">Total Submissions</p>
                <p className="text-3xl font-bold">{submissions.length}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                <p className="text-blue-200 text-sm">Active Fuel Types</p>
                <p className="text-3xl font-bold">{prices.length}</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-green-600 font-medium">
                <CheckCircle2 className="w-5 h-5" />
                Database Online
              </div>
              <div className="flex items-center gap-3 text-green-600 font-medium">
                <CheckCircle2 className="w-5 h-5" />
                Auth Service Active
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
