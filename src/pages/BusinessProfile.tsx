import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar, Footer } from '../components/Layout';
import { MOCK_BUSINESSES } from '../lib/mockData';
import { Star, CheckCircle2, Phone, MapPin, Clock, ShieldCheck, Calendar, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { formatCurrency } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';
import { businessService } from '../services/db';
import { Business, Service } from '../types';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

export default function BusinessProfile() {
  const { id } = useParams();
  const { theme } = useTheme();
  const [business, setBusiness] = React.useState<Business | null>(null);
  const [services, setServices] = React.useState<Service[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (id) {
      Promise.all([
        businessService.getById(id),
        businessService.getServices(id)
      ]).then(([biz, svcs]) => {
        if (biz) setBusiness(biz);
        setServices(svcs);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center font-display text-4xl font-black italic uppercase tracking-tighter transition-all animate-pulse">NamibConnect</div>;
  if (!business) return <div>Business not found</div>;

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Navbar />
      
      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/search" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent hover:opacity-80 mb-12">
            <ArrowLeft className="w-4 h-4" /> Back to Search
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column: Info & Services */}
            <div className="lg:col-span-2">
              <div className="flex flex-col md:flex-row gap-10 mb-16">
                <div className="w-full md:w-72 h-72 rounded-[3rem] overflow-hidden shrink-0 border-4 border-[var(--card-bg)] shadow-xl ring-1 ring-[var(--border-main)]">
                  <img src={business.imageUrl} alt={business.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h1 className="text-5xl font-black font-display uppercase italic tracking-tighter text-[var(--text-main)] leading-none">{business.name}</h1>
                    {business.verified && <div className="p-2 bg-blue-500/10 rounded-xl"><CheckCircle2 className="w-6 h-6 text-blue-500 shadow-neon" /></div>}
                  </div>
                  <div className="flex items-center gap-5 text-[10px] font-black uppercase tracking-widest mb-8">
                    <div className="flex items-center gap-1.5 py-1 px-3 bg-yellow-500/10 rounded-lg text-yellow-500">
                      ★ {business.rating} ({business.reviewCount} REVIEWS)
                    </div>
                    <div className="w-1 h-1 bg-[var(--border-main)] rounded-full" />
                    <span className="text-accent">{business.category}</span>
                  </div>
                  <p className="text-gray-400 text-lg font-medium leading-relaxed mb-10 uppercase tracking-tight">
                    {business.description}
                  </p>
                  <div className="flex flex-wrap gap-5">
                    <button className="btn-primary">Book Now</button>
                    <a 
                      href={`https://wa.me/${business.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center gap-2 border-green-500/30 text-[var(--text-main)] hover:border-green-500 shadow-[0px_4px_0px_0px_#22c55e]"
                    >
                      <Phone className="w-5 h-5" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-3xl font-black italic uppercase tracking-tighter text-[var(--text-main)] mb-10">Available Services</h2>
                <div className="space-y-6">
                  {services.map((service, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-8 rounded-[2.5rem] bg-[var(--card-bg)] border border-[var(--border-main)] hover:border-accent transition-all flex justify-between items-center group shadow-sm hover:shadow-neon"
                    >
                      <div>
                        <h3 className="text-xl font-black uppercase italic tracking-tighter text-[var(--text-main)] mb-2">{service.name}</h3>
                        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500">
                          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-accent" /> {service.duration} MIN</span>
                          <div className="w-1 h-1 bg-[var(--border-main)] rounded-full" />
                          <span className="text-accent">FROM {formatCurrency(service.price)}</span>
                        </div>
                      </div>
                      <button className="p-4 rounded-2xl bg-white/5 hover:bg-accent hover:text-white dark:bg-accent/10 dark:text-accent dark:hover:bg-accent dark:hover:text-white transition-all shadow-sm">
                        <Calendar className="w-6 h-6" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Location & Trust */}
            <div className="space-y-10">
              <div className="p-10 rounded-[3rem] bg-[var(--card-bg)] border border-[var(--border-main)] shadow-xl">
                <h3 className="text-xl font-black uppercase italic tracking-tighter text-[var(--text-main)] mb-8 flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-accent" /> Our Location
                </h3>
                <div className="h-72 rounded-[2rem] overflow-hidden mb-8 border border-[var(--border-main)] shadow-inner">
                   <APIProvider apiKey={API_KEY}>
                    <Map
                      defaultCenter={{ lat: business.location.lat, lng: business.location.lng }}
                      defaultZoom={15}
                      mapId={theme === 'dark' ? 'DARK_MAP' : 'LIGHT_MAP'}
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <AdvancedMarker position={{ lat: business.location.lat, lng: business.location.lng }} />
                    </Map>
                  </APIProvider>
                </div>
                <p className="text-gray-500 font-bold uppercase tracking-tight text-xs mb-8">{business.location.address}</p>
                <button className="w-full btn-secondary text-xs p-4">
                  Open in Google Maps
                </button>
              </div>

              <div className="p-10 rounded-[3rem] bg-accent/5 border border-accent/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10 group-hover:bg-accent/20 transition-all" />
                <div className="flex items-center gap-3 mb-6 text-accent">
                  <ShieldCheck className="w-8 h-8 shadow-neon" />
                  <h3 className="text-xl font-black uppercase italic tracking-tighter">Verified Pro</h3>
                </div>
                <p className="text-xs font-medium text-gray-500 leading-relaxed uppercase tracking-widest">
                  This business has been manually verified by the NamibConnect safety team. We confirm licenses, professional standards, and identity for your peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
