import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Navbar, Footer } from '../components/Layout';
import { dbService } from '../services/db';
import { UserProfile, Business } from '../types';
import { CheckCircle2, XCircle, Clock, ShieldCheck, Users, Briefcase, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export default function Admin() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = React.useState<UserProfile[]>([]);
  const [businesses, setBusinesses] = React.useState<Business[]>([]);
  const [fetching, setFetching] = React.useState(true);

  React.useEffect(() => {
    if (!loading && (!user || profile?.role !== 'admin')) {
      navigate('/');
    }

    if (user && profile?.role === 'admin') {
      Promise.all([
        dbService.list<UserProfile>('users'),
        dbService.list<Business>('businesses')
      ]).then(([allUsers, allBiz]) => {
        setUsers(allUsers);
        setBusinesses(allBiz);
        setFetching(false);
      });
    }
  }, [user, profile, loading, navigate]);

  if (loading || fetching) return <div className="h-screen flex items-center justify-center font-display text-4xl font-black italic uppercase tracking-tighter transition-all animate-pulse">NamibConnect Admin</div>;

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Navbar />
      
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-2xl bg-accent text-black flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-[var(--text-main)]">Control Center</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-10 rounded-[2.5rem] bg-[var(--card-bg)] border border-[var(--border-main)]">
            <Users className="w-8 h-8 text-accent mb-4" />
            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">Total Users</p>
            <p className="text-4xl font-black text-[var(--text-main)] italic">{users.length}</p>
          </div>
          <div className="p-10 rounded-[2.5rem] bg-[var(--card-bg)] border border-[var(--border-main)]">
            <Briefcase className="w-8 h-8 text-accent mb-4" />
            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">Businesses</p>
            <p className="text-4xl font-black text-[var(--text-main)] italic">{businesses.length}</p>
          </div>
          <div className="p-10 rounded-[2.5rem] bg-[var(--card-bg)] border border-[var(--border-main)]">
            <Activity className="w-8 h-8 text-accent mb-4" />
            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">Active Trials</p>
            <p className="text-4xl font-black text-[var(--text-main)] italic">{users.filter(u => u.isPaid).length}</p>
          </div>
        </div>

        <div className="space-y-16">
          <section>
            <h2 className="text-xl font-black uppercase italic tracking-widest text-accent mb-8 flex items-center gap-3">
              Provider Verification Queue <Clock className="w-4 h-4" />
            </h2>
            <div className="bg-[var(--card-bg)] rounded-[3rem] border border-[var(--border-main)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border-main)] bg-white/5">
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Name / Email</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">KYC Data</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.uid} className="border-b border-[var(--border-main)] hover:bg-white/5 transition-all">
                        <td className="p-6">
                          <p className="font-black uppercase tracking-tighter text-[var(--text-main)]">{u.displayName || 'Unnamed'}</p>
                          <p className="text-[10px] font-black text-gray-500">{u.email}</p>
                        </td>
                        <td className="p-6">
                          {u.isPaid ? (
                            <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-lg text-[8px] font-black uppercase tracking-widest">Paid Provider</span>
                          ) : (
                            <span className="px-3 py-1 bg-gray-500/10 text-gray-500 rounded-lg text-[8px] font-black uppercase tracking-widest">Client</span>
                          )}
                        </td>
                        <td className="p-6 max-w-xs">
                          {u.phone ? (
                            <div className="text-[8px] font-black text-gray-400 space-y-1">
                              <p className="text-white uppercase">ID: {u.nationalId}</p>
                              <p>{u.phone}</p>
                              <p className="truncate">{u.physicalAddress}</p>
                            </div>
                          ) : (
                            <p className="text-[8px] font-black text-gray-600 uppercase">No Data</p>
                          )}
                        </td>
                        <td className="p-6">
                          <div className="flex gap-2">
                             <button className="p-2 rounded-lg bg-green-500/20 text-green-500 hover:bg-green-500 transition-all hover:text-black">
                               <CheckCircle2 className="w-4 h-4" />
                             </button>
                             <button className="p-2 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500 transition-all hover:text-black">
                               <XCircle className="w-4 h-4" />
                             </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
