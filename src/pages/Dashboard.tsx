import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, Settings, Plus, Star, Users, TrendingUp, Clock, CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { formatCurrency, formatDate } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { cn } from '../lib/utils';
import { Navbar, Footer } from '../components/Layout';
import { businessService, dbService } from '../services/db';
import { Business, Appointment, Service } from '../types';
import { where } from 'firebase/firestore';

export default function Dashboard() {
  const { user, profile, loading } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState('overview');
  const [businesses, setBusinesses] = React.useState<Business[]>([]);
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [services, setServices] = React.useState<Service[]>([]);
  const [fetching, setFetching] = React.useState(true);

  React.useEffect(() => {
    if (!loading && !user) {
      navigate('/');
    }
    
    if (user && profile?.isPaid) {
      // Redirect to onboarding if KYC details are missing
      if (!profile.phone || !profile.nationalId) {
        navigate('/onboarding');
        return;
      }
      businessService.getOwnerBusinesses(user.uid).then(bizs => {
        setBusinesses(bizs);
        if (bizs.length > 0) {
          const bizId = bizs[0].id;
          Promise.all([
            businessService.getAppointments(bizId),
            businessService.getServices(bizId)
          ]).then(([apts, svcs]) => {
            setAppointments(apts);
            setServices(svcs);
            setFetching(false);
          });
        } else {
          setFetching(false);
        }
      });
    } else if (user && !profile?.isPaid) {
      setFetching(false);
    }
  }, [user, profile, loading, navigate]);

  if (loading || (fetching && profile?.isPaid)) return <div className="h-screen flex items-center justify-center font-display text-4xl font-black italic uppercase tracking-tighter transition-all animate-pulse">NamibConnect</div>;

  if (profile && !profile.isPaid) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)]">
        <Navbar />
        <main className="pt-40 pb-20 px-6">
          <div className="max-w-4xl mx-auto bg-[var(--card-bg)] rounded-[3rem] border border-[var(--border-main)] shadow-2xl p-16 text-center">
            <div className="w-24 h-24 rounded-3xl bg-accent/10 flex items-center justify-center mx-auto mb-10 shadow-neon">
              <ShieldCheck className="w-12 h-12 text-accent" />
            </div>
            <h1 className="text-5xl font-black italic uppercase tracking-tighter text-[var(--text-main)] mb-6">Action Required</h1>
            <p className="text-gray-400 font-black uppercase tracking-widest text-xs mb-12 max-w-lg mx-auto leading-relaxed">
              Your business dashboard is currently locked. To access professional tools and list your services in Namibia, you must activate your provider account.
            </p>
            <button 
              onClick={() => navigate('/checkout')}
              className="btn-primary py-6 px-12 text-xl italic"
            >
              Activate Account - N$299
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Navbar />
      
      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar */}
            <aside className="lg:w-72 shrink-0">
               <div className="p-8 bg-[var(--card-bg)] rounded-[2.5rem] border border-[var(--border-main)] shadow-xl sticky top-28">
                  <div className="flex items-center gap-4 mb-12 pb-8 border-b border-[var(--border-main)]">
                    {user?.photoURL ? (
                      <img src={user.photoURL} className="w-14 h-14 rounded-2xl ring-4 ring-accent shadow-neon" alt="" />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-white font-black text-xl">
                        {user?.displayName?.[0]}
                      </div>
                    )}
                    <div className="overflow-hidden">
                      <p className="font-black uppercase tracking-tighter text-[var(--text-main)] truncate">{user?.displayName}</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-accent">Expert Provider</p>
                    </div>
                  </div>

                  <nav className="space-y-4">
                    {[
                      { id: 'overview', name: 'Overview', icon: LayoutDashboard },
                      { id: 'appointments', name: 'Appointments', icon: Calendar },
                      { id: 'services', name: 'My Services', icon: Settings },
                      { id: 'reviews', name: 'Reviews', icon: Star },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                          "w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
                          activeTab === item.id 
                            ? "bg-accent text-white shadow-neon" 
                            : "text-gray-400 hover:bg-[var(--bg-main)]"
                        )}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.name}
                      </button>
                    ))}
                  </nav>
               </div>
            </aside>

            {/* Content Area */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-black font-display uppercase italic tracking-tighter text-[var(--text-main)]">
                  Welcome, {user?.displayName?.split(' ')[0]}
                </h1>
                <button className="btn-primary flex items-center gap-2">
                  <Plus className="w-5 h-5" /> Add Service
                </button>
              </div>

              {activeTab === 'overview' && (
                <div className="space-y-10">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { label: 'Estimated Revenue', value: 'N$24,280', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
                      { label: 'Happy Clients', value: '142', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                      { label: 'Active Jobs', value: '08', icon: Clock, color: 'text-accent', bg: 'bg-accent/10' },
                    ].map((stat, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-10 bg-[var(--card-bg)] rounded-[2.5rem] border border-[var(--border-main)] shadow-sm group hover:border-accent transition-all"
                      >
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:shadow-neon transition-all", stat.bg)}>
                          <stat.icon className={cn("w-7 h-7", stat.color)} />
                        </div>
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">{stat.label}</p>
                        <p className="text-4xl font-black font-display text-[var(--text-main)]">{stat.value}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Recent Appointments */}
                  <div className="bg-[var(--card-bg)] rounded-[3rem] border border-[var(--border-main)] shadow-xl p-10">
                    <div className="flex justify-between items-center mb-12">
                      <h2 className="text-2xl font-black uppercase italic tracking-tight text-[var(--text-main)]">Incoming Jobs</h2>
                      <button className="text-xs font-black uppercase tracking-widest text-accent hover:underline">View All Schedule</button>
                    </div>
                    
                    <div className="space-y-6">
                      {appointments.length > 0 ? appointments.map((apt) => (
                        <div key={apt.id} className="p-6 rounded-[2rem] bg-[var(--bg-main)] border border-[var(--border-main)] flex items-center justify-between group hover:border-accent transition-all">
                          <div className="flex items-center gap-6">
                            <div className="w-14 h-14 rounded-2xl bg-[var(--card-bg)] flex flex-col items-center justify-center border border-[var(--border-main)] shadow-sm group-hover:shadow-neon">
                              <span className="text-[10px] font-black text-accent uppercase tracking-tighter">
                                {new Date(apt.startTime).toLocaleString('en-US', { month: 'short' }).toUpperCase()}
                              </span>
                              <span className="text-2xl font-black text-[var(--text-main)]">
                                {new Date(apt.startTime).getDate()}
                              </span>
                            </div>
                            <div>
                              <p className="font-black uppercase tracking-tighter text-[var(--text-main)] text-xl leading-none mb-1">
                                Client Session
                              </p>
                              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                {new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} CAT
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-6">
                            <span className={cn(
                              "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest",
                              apt.status === 'confirmed' ? "bg-green-500/10 text-green-500" : 
                              apt.status === 'pending' ? "bg-yellow-500/10 text-yellow-500" :
                              "bg-red-500/10 text-red-500"
                            )}>
                              {apt.status}
                            </span>
                            <div className="flex gap-2">
                              <button className="p-3 rounded-2xl bg-white/5 hover:bg-green-500 hover:text-white dark:bg-green-500/10 dark:text-green-500 dark:hover:bg-green-500 dark:hover:text-white transition-all shadow-sm">
                                <CheckCircle2 className="w-6 h-6" />
                              </button>
                              <button className="p-3 rounded-2xl bg-white/5 hover:bg-red-500 hover:text-white dark:bg-red-500/10 dark:text-red-500 dark:hover:bg-red-500 dark:hover:text-white transition-all shadow-sm">
                                <XCircle className="w-6 h-6" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )) : (
                        <div className="py-20 text-center">
                          <p className="text-gray-500 font-black uppercase tracking-widest text-xs">No incoming jobs yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="bg-[var(--card-bg)] rounded-[3rem] border border-[var(--border-main)] shadow-xl p-10">
                  <div className="flex justify-between items-center mb-12">
                    <h2 className="text-2xl font-black uppercase italic tracking-tight text-[var(--text-main)]">My Services</h2>
                    <button className="btn-primary flex items-center gap-2 p-2 px-4 text-[10px]">
                      <Plus className="w-4 h-4" /> New
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.length > 0 ? services.map((svc) => (
                      <div key={svc.id} className="p-6 rounded-[2rem] bg-[var(--bg-main)] border border-[var(--border-main)] flex items-center justify-between group hover:border-accent transition-all">
                        <div>
                          <p className="font-black uppercase tracking-tighter text-[var(--text-main)] text-lg mb-1">{svc.name}</p>
                          <p className="text-[10px] font-black text-accent uppercase tracking-widest">N${svc.price}</p>
                        </div>
                        <button className="p-3 rounded-xl bg-white/5 border border-[var(--border-main)]">
                          <Settings className="w-4 h-4" />
                        </button>
                      </div>
                    )) : (
                      <div className="col-span-full py-20 text-center">
                        <p className="text-gray-500 font-black uppercase tracking-widest text-xs">No services listed.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab !== 'overview' && activeTab !== 'services' && (
                <div className="bg-[var(--card-bg)] rounded-[3rem] border border-[var(--border-main)] shadow-xl p-20 text-center">
                  <div className="text-6xl mb-8 animate-bounce">🚧</div>
                  <h2 className="text-3xl font-black uppercase italic tracking-tighter text-[var(--text-main)] mb-6">Under Construction</h2>
                  <p className="text-gray-500 font-medium max-w-sm mx-auto uppercase tracking-widest text-[10px]">
                    We're building out full {activeTab} management. Our Namibian engineers are on it!
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
