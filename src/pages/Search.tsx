import React from 'react';
import { Navbar, Footer, BusinessCard } from '../components/Layout';
import { MOCK_BUSINESSES } from '../lib/mockData';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { Search as SearchIcon, MapPin, SlidersHorizontal, Grid, Map as MapIcon, ChevronRight } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { businessService } from '../services/db';
import { Business } from '../types';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

export default function SearchPage() {
  const [viewMode, setViewMode] = React.useState<'grid' | 'map'>('grid');
  const [businesses, setBusinesses] = React.useState<Business[]>(MOCK_BUSINESSES);
  const { theme } = useTheme();

  React.useEffect(() => {
    businessService.getAll().then(data => {
      if (data.length > 0) setBusinesses(data);
    });
  }, []);
  
  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Navbar />
      
      <div className="pt-24 pb-12 border-b border-[var(--border-main)] bg-[var(--card-bg)] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-[2] flex items-center gap-4 p-5 bg-[var(--bg-main)] rounded-[2rem] border border-[var(--border-main)] focus-within:border-accent transition-all">
              <SearchIcon className="w-6 h-6 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search service... e.g. Barber, Electrician" 
                className="w-full bg-transparent border-none focus:ring-0 text-[var(--text-main)] font-black uppercase tracking-widest text-xs placeholder:text-gray-400" 
              />
            </div>
            <div className="flex-1 flex items-center gap-4 p-5 bg-[var(--bg-main)] rounded-[2rem] border border-[var(--border-main)] focus-within:border-accent transition-all">
              <MapPin className="w-6 h-6 text-accent" />
              <input 
                type="text" 
                placeholder="Region... e.g. Khomas" 
                className="w-full bg-transparent border-none focus:ring-0 text-[var(--text-main)] font-black uppercase tracking-widest text-xs placeholder:text-gray-400" 
              />
            </div>
            <button className="btn-primary px-10 flex items-center gap-2">
              Search <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex justify-between items-center mt-8">
            <div className="flex gap-4">
              <button className="flex items-center gap-3 px-8 py-3 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-main)] text-[10px] font-black uppercase tracking-widest hover:border-accent transition-all shadow-sm">
                <SlidersHorizontal className="w-4 h-4" /> Sort & Filter
              </button>
              <div className="hidden lg:flex items-center gap-4">
                 {['Online Now', 'Top Rated', 'Verified Only'].map(tag => (
                   <button key={tag} className="px-4 py-2 rounded-xl bg-accent/5 border border-accent/10 text-[9px] font-black uppercase tracking-widest text-accent hover:bg-accent transition-colors hover:text-white">
                     {tag}
                   </button>
                 ))}
              </div>
            </div>
            
            <div className="flex bg-[var(--bg-main)] rounded-2xl p-1.5 border border-[var(--border-main)] shadow-inner">
              <button 
                onClick={() => setViewMode('grid')}
                className={cn(
                  "p-3 rounded-xl transition-all",
                  viewMode === 'grid' ? "bg-accent text-white shadow-neon" : "text-gray-500 hover:bg-[var(--card-bg)]"
                )}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={cn(
                  "p-3 rounded-xl transition-all",
                  viewMode === 'map' ? "bg-accent text-white shadow-neon" : "text-gray-500 hover:bg-[var(--card-bg)]"
                )}
              >
                <MapIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
 
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter text-[var(--text-main)]">
            Displaying <span className="text-accent underline decoration-accent/20">All Results</span> in Namibia
          </h2>
        </div>
 
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {businesses.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <BusinessCard business={b} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-[700px] rounded-[3rem] overflow-hidden border border-[var(--border-main)] shadow-2xl relative"
          >
            <APIProvider apiKey={API_KEY}>
              <Map
                defaultCenter={{ lat: -22.5609, lng: 17.0658 }} // Windhoek center
                defaultZoom={13}
                mapId={theme === 'dark' ? 'DARK_MAP' : 'LIGHT_MAP'}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
              >
                {businesses.map((b) => (
                  <AdvancedMarker 
                    key={b.id} 
                    position={{ lat: b.location.lat, lng: b.location.lng }}
                    title={b.name}
                  >
                    <div className="bg-[var(--card-bg)] p-2 rounded-2xl shadow-xl border border-accent/20 flex items-center gap-3 max-w-[180px] group transition-all hover:scale-110">
                       <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center shrink-0 shadow-neon">
                         <span className="text-xl">
                           {b.category.toLowerCase().includes('salon') ? '✂️' : 
                            b.category.toLowerCase().includes('plumb') ? '🪠' : 
                            b.category.toLowerCase().includes('car') ? '🚗' : '🔧'}
                         </span>
                       </div>
                       <div className="overflow-hidden">
                         <p className="font-black text-[10px] uppercase tracking-tighter truncate text-[var(--text-main)]">{b.name}</p>
                         <p className="text-[8px] font-black text-accent uppercase tracking-widest">{b.category}</p>
                       </div>
                    </div>
                  </AdvancedMarker>
                ))}
              </Map>
            </APIProvider>
          </motion.div>
        )}
      </main>
 
      <Footer />
    </div>
  );
}

// Re-using helper here for brevity, would normally import

