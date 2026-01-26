
import React from 'react';
import { LogIn, Key, UserPlus, Fingerprint, Lock } from 'lucide-react';

const Portal: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-blue-950 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-full h-full bg-blue-500 rounded-full blur-[200px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <span className="text-blue-400 font-black uppercase tracking-[0.3em] text-[11px] mb-6 block">Digital Health</span>
            <h2 className="text-5xl md:text-7xl font-black mb-12 leading-[1.1] tracking-tighter">Wellness at <br /><span className="text-blue-300">Your Fingertips.</span></h2>
            
            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="bg-blue-800/40 p-5 rounded-[2rem] text-blue-300 h-fit border border-blue-700 shadow-xl">
                  <Fingerprint size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-black mb-3 uppercase tracking-tight">Secure Patient Access</h4>
                  <p className="text-blue-200/70 text-base leading-relaxed font-medium">Log in to view your medication history, set smart refill reminders, and message our expert pharmacists through our HIPAA-compliant portal.</p>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="bg-blue-800/40 p-5 rounded-[2rem] text-blue-300 h-fit border border-blue-700 shadow-xl">
                  <Lock size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-black mb-3 uppercase tracking-tight">Express Checkout</h4>
                  <p className="text-blue-200/70 text-base leading-relaxed font-medium">Save your payment and insurance information securely for a faster, contactless experience in-store or via local delivery.</p>
                </div>
              </div>
            </div>

            <div className="mt-20 flex flex-wrap gap-6 justify-center lg:justify-start">
               <div className="bg-white/10 px-8 py-4 rounded-2xl border border-white/20 flex items-center gap-4 transition-all hover:bg-white/20">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Apple_logo_black.svg" className="w-6 invert opacity-80" alt="Apple logo" />
                 <span className="text-[11px] font-black uppercase tracking-widest text-blue-100">App Store</span>
               </div>
               <div className="bg-white/10 px-8 py-4 rounded-2xl border border-white/20 flex items-center gap-4 transition-all hover:bg-white/20">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Google_Play_logo_2022.svg" className="w-6 opacity-80" alt="Play Store logo" />
                 <span className="text-[11px] font-black uppercase tracking-widest text-blue-100">Google Play</span>
               </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full max-w-2xl">
            <div className="bg-white text-blue-950 p-10 md:p-16 rounded-[4rem] shadow-2xl relative border-t-8 border-blue-600">
              <div className="flex justify-between items-center mb-12">
                <h3 className="text-3xl font-black uppercase tracking-tight">Patient Login</h3>
                <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
                  <LogIn size={28} />
                </div>
              </div>

              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="text-[11px] font-black uppercase text-neutral-400 tracking-widest mb-4 block">Patient Email or RX Number</label>
                  <input 
                    type="text" 
                    placeholder="e.g. j.doe@email.com" 
                    className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-bold placeholder:text-neutral-300 shadow-inner"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-black uppercase text-neutral-400 tracking-widest mb-4 block">Access Key / PIN</label>
                  <div className="relative">
                    <input 
                      type="password" 
                      placeholder="••••••••" 
                      className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-blue-100 outline-none transition-all font-bold placeholder:text-neutral-300 shadow-inner"
                    />
                    <button type="button" className="absolute right-6 top-1/2 -translate-y-1/2 text-blue-600 font-bold text-[11px] uppercase tracking-widest hover:text-blue-800 transition-colors">Forgot?</button>
                  </div>
                </div>
                
                <button className="w-full bg-blue-600 text-white font-black py-6 rounded-[2rem] text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-600/30 hover:bg-blue-700 transition-all hover:scale-[1.01] active:scale-95">
                  Sign In Securely
                </button>
                
                <div className="pt-10 border-t border-neutral-100 flex flex-col gap-6">
                  <button className="flex items-center justify-between group px-4 py-2 hover:bg-neutral-50 rounded-xl transition-all">
                    <span className="text-xs font-bold text-neutral-500 group-hover:text-blue-600 transition-colors uppercase tracking-tight">Register New Account</span>
                    <UserPlus size={20} className="text-neutral-300 group-hover:text-blue-600 transition-colors" />
                  </button>
                  <button className="flex items-center justify-between group px-4 py-2 hover:bg-neutral-50 rounded-xl transition-all">
                    <span className="text-xs font-bold text-neutral-500 group-hover:text-blue-600 transition-colors uppercase tracking-tight">Guest Refill (No Login)</span>
                    <Key size={20} className="text-neutral-300 group-hover:text-blue-600 transition-colors" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portal;
