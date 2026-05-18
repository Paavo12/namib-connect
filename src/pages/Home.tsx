import React from 'react';
import { Navbar, Hero, CategoryGrid, FeaturedSection, Footer } from '../components/Layout';
import { MOCK_BUSINESSES } from '../lib/mockData';
import { ShieldCheck, Clock, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { businessService } from '../services/db';
import { Business } from '../types';

export default function Home() {
  const [businesses, setBusinesses] = React.useState<Business[]>(MOCK_BUSINESSES);

  React.useEffect(() => {
    businessService.getAll().then(data => {
      if (data.length > 0) setBusinesses(data);
    });
  }, []);
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <CategoryGrid />
        <FeaturedSection businesses={businesses} />
        
        {/* Trust/Workflow Section */}
        <section className="py-24 bg-[var(--bg-main)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-5xl font-black mb-16 uppercase italic text-[var(--text-main)] tracking-tighter">Simple Success</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {[
                { title: 'Search', desc: 'Find specialized experts anywhere in Namibia instantly.', icon: '🔍' },
                { title: 'Book', desc: 'Secure your spot with real-time calendars and SMS alerts.', icon: '📅' },
                { title: 'Connect', desc: 'WhatsApp the provider directly for specialized requests.', icon: '💬' },
              ].map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group"
                >
                  <div className="text-4xl mb-6 bg-[var(--card-bg)] w-20 h-20 flex items-center justify-center rounded-[2rem] mx-auto border border-[var(--border-main)] group-hover:border-accent transition-all duration-500 shadow-sm group-hover:shadow-neon relative overflow-hidden">
                    <span className="relative z-10 transition-transform duration-500 group-hover:scale-110">{step.icon}</span>
                    <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="text-xl font-black mb-4 uppercase tracking-tighter text-[var(--text-main)]">{step.title}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed uppercase text-xs tracking-tight">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Business CTA */}
        <section className="py-32 bg-[var(--bg-main)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[var(--card-bg)] border-2 border-[var(--border-main)] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group shadow-2xl">
              <div className="relative z-10">
                <h2 className="text-5xl md:text-7xl font-black text-[var(--text-main)] mb-6 uppercase italic leading-none tracking-tighter">List your <br/> business</h2>
                <p className="text-gray-500 font-bold uppercase tracking-tighter mb-10 max-w-xl mx-auto leading-relaxed">
                  NamibConnect helps local businesses grow. Get found by clients looking for your expertise.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <button className="btn-primary py-5 px-12 text-xl">Sign Up Free</button>
                  <button className="btn-secondary py-5 px-12 text-xl">Learn More</button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      {/* Bottom Status Bar */}
      <footer className="h-14 px-8 flex items-center justify-between border-t border-[var(--border-main)] bg-[var(--bg-main)] sticky bottom-0 z-40 hidden md:flex">
        <div className="flex items-center gap-12 text-[var(--text-main)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent" />
            <span className="text-[10px] font-black uppercase tracking-widest leading-none opacity-60">Verified Namibia Pros</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-500" />
            <span className="text-[10px] font-black uppercase tracking-widest leading-none opacity-60">Instant Booking</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-green-500" />
            <span className="text-[10px] font-black uppercase tracking-widest leading-none opacity-60">Direct Connection</span>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-[var(--card-bg)] px-4 py-1.5 rounded-full border border-[var(--border-main)] shadow-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-neon"></div>
          <span className="text-[10px] font-black uppercase text-[var(--text-main)] tracking-wider">NamibConnect Network: Online</span>
        </div>
      </footer>
    </div>
  );
}
