import React from 'react';
import { Navbar, Footer } from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, CreditCard, Banknote, Smartphone, ShieldCheck } from 'lucide-react';
import { dbService } from '../services/db';

export default function Checkout() {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const [method, setMethod] = React.useState<'card' | 'eft' | 'paytoday'>('card');
  const [processing, setProcessing] = React.useState(false);

  React.useEffect(() => {
    if (!loading && !user) navigate('/');
    if (profile?.isPaid) navigate('/dashboard');
  }, [user, profile, loading, navigate]);

  const handlePayment = async () => {
    setProcessing(true);
    // Simulate payment processing
    setTimeout(async () => {
      try {
        if (user) {
          await dbService.update('users', user.uid, {
            isPaid: true,
            role: 'provider', // Auto-upgrade to provider on payment
            subscriptionExpires: Date.now() + 30 * 24 * 60 * 60 * 1000 // 30 days
          });
          alert("Payment Successful! Welcome to NamibConnect Business.");
          window.location.href = '/dashboard';
        }
      } catch (err) {
        console.error(err);
        setProcessing(false);
      }
    }, 2000);
  };

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      <Navbar />
      
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-accent font-black uppercase tracking-widest text-[10px] mb-4 block">Business Registration</span>
            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-[var(--text-main)] leading-none mb-10">
              Upgrade to <br /><span className="text-accent">Provider</span>
            </h1>
            
            <div className="space-y-6">
              {[
                "Unlimited service listings",
                "Advanced business dashboard",
                "Priority in search results",
                "Direct WhatsApp lead integration",
                "Verified Business Badge"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="w-5 h-5 text-accent" />
                  </div>
                  <p className="font-black uppercase tracking-tighter text-gray-400 text-sm">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 rounded-[2rem] bg-[var(--card-bg)] border border-[var(--border-main)] relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-all" />
              <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2">Monthly Subscription</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-[var(--text-main)] italic">N$299</span>
                <span className="text-sm font-black text-gray-400 uppercase tracking-tighter">/ month</span>
              </div>
              <p className="mt-4 text-[10px] font-black text-gray-500 uppercase italic">Cancel anytime. No hidden fees.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[var(--card-bg)] rounded-[3rem] border border-[var(--border-main)] shadow-2xl p-10 md:p-12"
          >
            <h2 className="text-2xl font-black uppercase italic tracking-tighter text-[var(--text-main)] mb-8">Select Payment Method</h2>
            
            <div className="space-y-4 mb-10">
              <button 
                onClick={() => setMethod('card')}
                className={`w-full p-6 rounded-2xl border transition-all flex items-center justify-between group ${method === 'card' ? 'bg-accent/10 border-accent shadow-neon' : 'bg-[var(--bg-main)] border-[var(--border-main)] hover:border-gray-600'}`}
              >
                <div className="flex items-center gap-6">
                  <CreditCard className={`w-6 h-6 ${method === 'card' ? 'text-accent' : 'text-gray-500'}`} />
                  <div className="text-left">
                    <p className={`font-black uppercase tracking-tighter text-lg leading-none ${method === 'card' ? 'text-accent' : 'text-[var(--text-main)]'}`}>Debit / Credit Card</p>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">Visa, Mastercard via DPO</p>
                  </div>
                </div>
                {method === 'card' && <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_var(--accent-color)]" />}
              </button>

              <button 
                onClick={() => setMethod('paytoday')}
                className={`w-full p-6 rounded-2xl border transition-all flex items-center justify-between group ${method === 'paytoday' ? 'bg-accent/10 border-accent shadow-neon' : 'bg-[var(--bg-main)] border-[var(--border-main)] hover:border-gray-600'}`}
              >
                <div className="flex items-center gap-6">
                  <Smartphone className={`w-6 h-6 ${method === 'paytoday' ? 'text-accent' : 'text-gray-500'}`} />
                  <div className="text-left">
                    <p className={`font-black uppercase tracking-tighter text-lg leading-none ${method === 'paytoday' ? 'text-accent' : 'text-[var(--text-main)]'}`}>PayToday / PayPe</p>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">Swift Namibian Mobile Payment</p>
                  </div>
                </div>
                {method === 'paytoday' && <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_var(--accent-color)]" />}
              </button>

              <button 
                onClick={() => setMethod('eft')}
                className={`w-full p-6 rounded-2xl border transition-all flex items-center justify-between group ${method === 'eft' ? 'bg-accent/10 border-accent shadow-neon' : 'bg-[var(--bg-main)] border-[var(--border-main)] hover:border-gray-600'}`}
              >
                <div className="flex items-center gap-6">
                  <Banknote className={`w-6 h-6 ${method === 'eft' ? 'text-accent' : 'text-gray-500'}`} />
                  <div className="text-left">
                    <p className={`font-black uppercase tracking-tighter text-lg leading-none ${method === 'eft' ? 'text-accent' : 'text-[var(--text-main)]'}`}>Bank Transfer (EFT)</p>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">Manual Verification</p>
                  </div>
                </div>
                {method === 'eft' && <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_var(--accent-color)]" />}
              </button>
            </div>

            {method === 'eft' && (
              <div className="mb-10 p-6 rounded-2xl bg-black/20 border border-white/5 space-y-3">
                <p className="text-[10px] font-black text-accent uppercase tracking-widest">FNB Namibia Details</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Account Name</p>
                    <p className="text-xs font-black text-white uppercase tracking-tighter">NamibConnect PTY</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Account Number</p>
                    <p className="text-xs font-black text-white uppercase tracking-tighter">62271234567</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Branch Code</p>
                    <p className="text-xs font-black text-white uppercase tracking-tighter">280172</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Reference</p>
                    <p className="text-xs font-black text-accent uppercase tracking-tighter italic">NC-{user?.uid.slice(0, 6).toUpperCase()}</p>
                  </div>
                </div>
              </div>
            )}

            <button 
              disabled={processing}
              onClick={handlePayment}
              className="w-full py-6 rounded-[2rem] bg-accent text-black font-black uppercase italic tracking-tighter text-xl hover:shadow-[0_0_30px_var(--accent-color)] transition-all disabled:opacity-50 disabled:animate-pulse relative overflow-hidden group"
            >
              {processing ? (
                "Processing Payment..."
              ) : (
                <span className="flex items-center justify-center gap-3">
                  Activate Now <ShieldCheck className="w-6 h-6" />
                </span>
              )}
            </button>
            <p className="mt-6 text-center text-[10px] font-black text-gray-500 uppercase tracking-widest">Secure transaction powered by Namibian Gateways</p>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
