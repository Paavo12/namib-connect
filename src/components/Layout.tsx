import React from 'react';
import { Search, MapPin, Menu, X, Star, CheckCircle2, Phone, Calendar, ArrowRight, User as UserIcon, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, login, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between h-full items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12 shadow-neon">
              <span className="text-white font-display font-black text-xl">N</span>
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-[var(--text-main)]">NamibConnect</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-bold text-accent border-b-2 border-accent pb-1">Home</Link>
            <Link to="/search" className="text-sm font-bold text-gray-400 hover:text-[var(--text-main)] transition-colors">Find Local Pros</Link>
            <a href="#" className="text-sm font-bold text-gray-400 hover:text-[var(--text-main)] transition-colors">Pricing</a>
            <a href="#" className="text-sm font-bold text-gray-400 hover:text-[var(--text-main)] transition-colors">About</a>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-[var(--border-main)] text-[var(--text-main)] hover:bg-[var(--border-main)] transition-all"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {user ? (
              <div className="flex items-center gap-6 border-l border-[var(--border-main)] pl-6">
                <Link to="/dashboard" className="text-sm font-bold uppercase tracking-widest text-accent">Dashboard</Link>
                <button onClick={logout} className="text-sm font-black text-gray-500 hover:text-[var(--text-main)] transition-colors">Sign Out</button>
              </div>
            ) : (
              <div className="flex items-center gap-6 border-l border-[var(--border-main)] pl-6">
                 <button onClick={login} className="text-sm font-bold text-gray-500 hover:text-[var(--text-main)]">Provider Login</button>
                 <button onClick={login} className="btn-primary">Get Listed</button>
              </div>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-black/5"
          >
            <div className="px-4 py-6 space-y-4">
              <Link to="/search" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Find Services</Link>
              <a href="#" className="block text-lg font-medium">How it Works</a>
              
              {user ? (
                <>
                  <Link to="/dashboard" className="block text-lg font-medium text-accent" onClick={() => setIsOpen(false)}>Dashboard</Link>
                  <button onClick={() => { logout(); setIsOpen(false); }} className="w-full text-left text-lg font-medium text-gray-500">Sign Out</button>
                </>
              ) : (
                <button onClick={() => { login(); setIsOpen(false); }} className="w-full btn-primary">Sign In</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Hero() {
  return (
    <section className="relative pt-32 pb-40 bg-[var(--bg-main)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--card-bg)] border border-[var(--border-main)] text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 mx-auto shadow-sm">
            <div className="w-2 bg-accent h-2 rounded-full animate-pulse" />
            Namibia's Marketplace for Local Experts
          </div>
          <h1 className="text-6xl md:text-[5.5rem] font-black leading-[0.85] tracking-tighter text-[var(--text-main)] mb-8 uppercase">
            TRUSTED <span className="text-accent italic underline decoration-blue-500/20 decoration-8 underline-offset-8">LOCAL</span> <br className="hidden md:block" /> 
            PROS AT YOUR CALL
          </h1>
          <p className="text-lg text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed uppercase tracking-tight">
            Book professional salons, plumbers, cleaners & more <br className="hidden md:block" /> 
            from verified businesses across Namibia's 14 regions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bold-search max-w-4xl mx-auto"
        >
          <div className="flex-1 w-full flex items-center px-4 md:border-r border-[var(--border-main)]">
            <Search className="w-5 h-5 text-gray-500 mr-3 shrink-0" />
            <input 
              type="text" 
              placeholder="What do you need? e.g. barber, car rental" 
              className="w-full py-4 bg-transparent outline-none font-bold text-[var(--text-main)] placeholder:text-gray-400"
            />
          </div>
          <div className="hidden md:flex items-center px-4 min-w-[200px]">
            <MapPin className="w-5 h-5 text-accent mr-3 shrink-0" />
            <span className="text-sm font-bold text-gray-400">Windhoek, Namibia</span>
          </div>
          <Link to="/search" className="btn-primary flex items-center justify-center w-full md:w-auto">
            Find Now
          </Link>
        </motion.div>

        <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Trending:</span>
          {['Hair Salon', 'Barbershop', 'Plumber', 'Car Rental', 'Catering'].map((cat) => (
            <button key={cat} className="px-5 py-2 bg-[var(--card-bg)] hover:bg-accent hover:text-white rounded-xl text-xs font-bold text-gray-400 transition-all border border-[var(--border-main)]">
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-12 text-gray-500">
           <div className="flex items-center gap-2">
             <CheckCircle2 className="w-4 h-4 text-blue-500" />
             <span className="text-xs font-bold uppercase tracking-widest">Verified Providers</span>
           </div>
           <div className="flex items-center gap-2">
             <Calendar className="w-4 h-4 text-orange-500" />
             <span className="text-xs font-bold uppercase tracking-widest">Book Instantly</span>
           </div>
           <div className="flex items-center gap-2">
             <Phone className="w-4 h-4 text-green-500" />
             <span className="text-xs font-bold uppercase tracking-widest">WhatsApp Ready</span>
           </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />
    </section>
  );
}

export function CategoryGrid() {
  const categoryGroups = [
    {
      title: "BOOKABLE SERVICES",
      dotColor: "bg-green-500",
      type: "bookable",
      categories: [
        { name: 'Hair Salon', icon: '✂️', desc: 'Expert styling & haircare' },
        { name: 'Car Rental', icon: '🚗', desc: 'Explore Namibia freely' },
        { name: 'Cleaning', icon: '🧹', desc: 'Top-tier home hygiene' },
        { name: 'Barbershop', icon: '💈', desc: 'Precision cuts & shaves' },
      ],
    },
    {
      title: "REQUEST A QUOTE",
      dotColor: "bg-blue-500",
      type: "quote",
      categories: [
        { name: 'Plumbing', icon: '🪠', desc: 'Reliable water solutions' },
        { name: 'Electrician', icon: '⚡', desc: 'Certified electrical work' },
        { name: 'Catering', icon: '🥘', desc: 'Premium events dining' },
        { name: 'IT Services', icon: '💻', desc: 'Fast tech troubleshooting' },
      ],
    },
    {
      title: "DIRECTORY LISTINGS",
      dotColor: "bg-gray-400",
      type: "directory",
      categories: [
        { name: 'Banks', icon: '🏦', desc: 'Local financial hubs' },
        { name: 'Shops', icon: '🛍️', desc: 'Retail & convenience' },
        { name: 'Offices', icon: '🏢', desc: 'Corporate & government' },
        { name: 'Healthcare', icon: '🏥', desc: 'Hospitals & clinics' },
      ],
    },
  ];

  return (
    <section className="py-32 bg-[var(--bg-main)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="text-5xl font-black mb-4 uppercase italic tracking-tighter text-[var(--text-main)] leading-none">Browse by <br className="md:hidden" /> Category</h2>
          <p className="text-gray-500 font-bold uppercase tracking-tight text-xs">Everything you need, organized for your convenience.</p>
        </div>

        <div className="space-y-24">
          {categoryGroups.map((group, groupIdx) => (
            <div key={group.title}>
              <div className="flex items-center gap-3 mb-12">
                <div className={cn("w-3 h-3 rounded-full shadow-neon", group.dotColor)} />
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[var(--text-main)] italic">{group.title}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {group.categories.map((cat, i) => (
                  <motion.div
                    key={cat.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                    className="p-8 rounded-[2.5rem] bg-[var(--card-bg)] border border-[var(--border-main)] hover:border-accent transition-all group cursor-pointer shadow-xl relative overflow-hidden"
                  >
                    <div className="text-3xl mb-8 transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0">{cat.icon}</div>
                    <div className="mb-10">
                      <h4 className="text-xl font-black uppercase italic tracking-tighter text-[var(--text-main)] mb-2">{cat.name}</h4>
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-tight">{cat.desc}</p>
                    </div>
                    
                    <Link to="/search" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent group-hover:gap-3 transition-all mt-auto underline decoration-accent/20">
                      {group.type === 'bookable' ? 'Book Now' : group.type === 'quote' ? 'Get Quote' : 'Directory'} <ArrowRight className="w-4 h-4" />
                    </Link>
                    
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -z-10 group-hover:bg-accent/10 transition-all" />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BusinessCard({ business }: { business: any; key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-[var(--card-bg)] p-6 rounded-[3rem] border border-[var(--border-main)] hover:shadow-2xl transition-all flex flex-col gap-6"
    >
      <div className="h-48 w-full rounded-[2rem] overflow-hidden shrink-0 border-4 border-[var(--card-bg)] shadow-sm ring-1 ring-[var(--border-main)]">
        <img 
          src={business.imageUrl} 
          alt={business.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      <div className="flex-1 flex flex-col px-2">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 overflow-hidden pr-2">
            <Link to={`/business/${business.id}`}>
              <h3 className="text-xl font-black uppercase tracking-tighter group-hover:text-accent transition-colors leading-tight mb-2 text-[var(--text-main)] truncate">
                {business.name}
              </h3>
            </Link>
            {business.verified && <span className="badge-verified">Verified Pro</span>}
          </div>
          <div className="flex items-center gap-1 font-black text-[10px] italic py-1 px-3 bg-yellow-500/10 rounded-lg text-yellow-500 shrink-0">
            ★ {business.rating}
          </div>
        </div>
        
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-6 line-clamp-2 leading-relaxed opacity-70">
          {business.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6 border-t border-dashed border-[var(--border-main)]">
          <span className="text-accent font-black tracking-tighter text-sm uppercase italic">Starting N$350.00</span>
          <div className="flex gap-2">
            <a 
              href={`https://wa.me/${business.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-2xl bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all shadow-sm"
            >
              <Phone className="w-4 h-4" />
            </a>
            <Link 
              to={`/business/${business.id}`}
              className="px-5 py-2.5 bg-accent text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:opacity-80 transition-all shadow-neon"
            >
              Book
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedSection({ businesses }: { businesses: any[] }) {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-5xl font-black mb-4 uppercase italic leading-none">Top-Rated <br/> Professionals</h2>
          <p className="text-gray-400 font-bold uppercase tracking-tighter">Hand-picked services near you, verified and reviewed.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businesses.map((b, i) => (
            <div key={b.id}>
              <BusinessCard business={b} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[var(--bg-main)] text-[var(--text-main)] pt-20 pb-10 border-t border-[var(--border-main)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-neon">
                <span className="text-white font-display font-black text-xl">N</span>
              </div>
              <span className="font-display font-black text-2xl tracking-tighter">NamibConnect</span>
            </div>
            <p className="text-gray-500 max-w-sm text-lg font-bold uppercase tracking-tighter leading-tight">
              Proudly Namibian. Connecting our communities one service at a time.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Categories</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Featured Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Partner Program</a></li>
              <li><a href="#" className="hover:text-white transition-colors">How it Works</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 NamibConnect. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
