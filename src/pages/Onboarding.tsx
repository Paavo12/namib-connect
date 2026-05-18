import React from 'react';
import { Navbar, Footer } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, User, Phone, MapPin, CreditCard } from 'lucide-react';
import { dbService } from '../services/db';

export default function Onboarding() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    phone: '',
    nationalId: '',
    physicalAddress: ''
  });
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (!loading && (!user || !profile?.isPaid)) navigate('/');
    if (profile?.nationalId && profile?.phone) navigate('/dashboard');
  }, [user, profile, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (user) {
        await dbService.update('users', user.uid, {
          ...formData,
          updatedAt: Date.now()
        });
        alert("Details saved successfully!");
        window.location.href = '/dashboard';
      }
    } catch (err) {
      console.error(err);
      setSaving(false);
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Navbar />
      
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[var(--card-bg)] rounded-[3rem] border border-[var(--border-main)] shadow-2xl p-10 md:p-16"
        >
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-8">
            <ShieldCheck className="w-8 h-8 text-accent" />
          </div>
          
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-[var(--text-main)] mb-4">
            Verify Your Identity
          </h1>
          <p className="text-gray-400 font-black uppercase tracking-widest text-[10px] mb-12">
            NamibConnect requires all providers to be traceable. Please provide your official details to proceed.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest flex items-center gap-2">
                <Phone className="w-3 h-3 text-accent" /> Mobile Number
              </label>
              <input 
                required
                type="tel"
                placeholder="+264 81 123 4567"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] rounded-2xl p-5 text-[var(--text-main)] font-black uppercase tracking-tighter focus:border-accent outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest flex items-center gap-2">
                <CreditCard className="w-3 h-3 text-accent" /> National ID / Passport Number
              </label>
              <input 
                required
                type="text"
                placeholder="ID Number"
                value={formData.nationalId}
                onChange={(e) => setFormData({...formData, nationalId: e.target.value})}
                className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] rounded-2xl p-5 text-[var(--text-main)] font-black uppercase tracking-tighter focus:border-accent outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest flex items-center gap-2">
                <MapPin className="w-3 h-3 text-accent" /> Physical Home/Business Address
              </label>
              <textarea 
                required
                rows={3}
                placeholder="Unit, Street, Town"
                value={formData.physicalAddress}
                onChange={(e) => setFormData({...formData, physicalAddress: e.target.value})}
                className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] rounded-2xl p-5 text-[var(--text-main)] font-black uppercase tracking-tighter focus:border-accent outline-none transition-all resize-none"
              />
            </div>

            <div className="pt-6">
              <button 
                type="submit"
                disabled={saving}
                className="w-full py-6 rounded-2xl bg-accent text-black font-black uppercase italic tracking-tighter text-lg hover:shadow-[0_0_30px_var(--accent-color)] transition-all disabled:opacity-50"
              >
                {saving ? "Verifying..." : "Complete Setup"}
              </button>
              <p className="mt-6 text-center text-[8px] font-black text-gray-500 uppercase tracking-widest">
                This data is secured and only visible to NamibConnect administrators.
              </p>
            </div>
          </form>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
}
