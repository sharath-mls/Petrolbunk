import { motion } from 'motion/react';
import { Shield, Award, Users, History, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.img
            initial={{ scale: 1.1, opacity: 0.3 }}
            animate={{ scale: 1, opacity: 0.2 }}
            transition={{ duration: 8 }}
            src="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=2070&auto=format&fit=crop"
            alt="About Us Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Our Story & <span className="text-blue-500">Commitment</span>
          </motion.h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Since 1998, FuelFlow has been more than just a petrol station. We are a cornerstone of the community, dedicated to quality and service.
          </p>
        </div>
      </section>

      {/* Brand Affiliation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">Official Partner</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
              Proudly Affiliated with <br />
              <span className="text-blue-600">Indian Oil Corporation</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              As an authorized dealer of Indian Oil Corporation Ltd (IOCL), we bring you the highest standards of fuel quality and technological innovation. Our partnership ensures that every drop of fuel you purchase is backed by the trust and heritage of India's largest commercial oil company.
            </p>
            <div className="space-y-4">
              {[
                'ISO 9001:2015 Certified Quality Control',
                'Advanced Fuel Filtration Systems',
                'Transparent Pricing & Digital Billing',
                'Eco-friendly Waste Management'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1527030280862-64139fba04ca?q=80&w=1920&auto=format&fit=crop"
                alt="Station Team"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">25+</p>
                  <p className="text-sm text-slate-500">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-500 max-w-xl mx-auto">The principles that guide every interaction and every service we provide.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Integrity', desc: 'Honest pricing and accurate measurements are the foundation of our business. We value your trust above all else.' },
              { icon: Users, title: 'Customer First', desc: 'Our staff is trained to provide helpful, courteous service to ensure your visit is quick and pleasant.' },
              { icon: History, title: 'Heritage', desc: 'We take pride in our long-standing history of serving the community with dedication and reliability.' }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm transition-all"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
