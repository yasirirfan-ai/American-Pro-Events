
import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUpRight, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-24 border-t-8 border-cyan-900 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32">
          <div className="lg:w-1/3">
            <div className="flex items-center gap-3 mb-8">
               <Zap size={32} className="text-cyan-400" />
               <h2 className="text-2xl font-black italic tracking-tighter text-white">AMERICAN PROMO<span className="text-cyan-400">.</span></h2>
            </div>
            <p className="text-stone-500 text-lg font-medium leading-relaxed max-w-sm mb-12">
              Leading the Eastern USA in professional pyrotechnic displays and promotional excellence. Built on safety, innovation, and awe.
            </p>
            <div className="flex gap-6">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:text-black transition-all rounded-lg">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 lg:w-2/3">
            <div>
              <h4 className="text-[10px] font-black uppercase text-cyan-400 tracking-[0.4em] mb-10">Exploration</h4>
              <ul className="space-y-6 text-xl font-black uppercase tracking-tighter text-stone-300 italic">
                <li><a href="#products" className="hover:text-cyan-400 flex items-center gap-2">Inventory <ArrowUpRight size={14} /></a></li>
                <li><a href="#events" className="hover:text-cyan-400 flex items-center gap-2">Displays <ArrowUpRight size={14} /></a></li>
                <li><a href="#about" className="hover:text-cyan-400 flex items-center gap-2">The Hub <ArrowUpRight size={14} /></a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase text-cyan-400 tracking-[0.4em] mb-10">Logistics</h4>
              <ul className="space-y-4 text-sm font-bold text-stone-500">
                <li>(256) 764-5161</li>
                <li>wholesale@americanpromo.com</li>
                <li>4511 Helton Dr</li>
                <li>Florence, AL 35630</li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-[10px] font-black uppercase text-cyan-400 tracking-[0.4em] mb-10">Launch List</h4>
              <p className="text-stone-500 text-xs font-bold mb-8">Get exclusive early access to the new season's firework containers.</p>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="EMAIL" 
                  className="bg-white/5 border-white/10 px-6 py-4 text-[10px] font-black tracking-widest text-white w-full focus:ring-2 focus:ring-cyan-500 outline-none rounded-l-lg"
                />
                <button className="bg-cyan-500 text-black px-6 py-4 font-black text-[10px] tracking-widest hover:bg-white transition-all rounded-r-lg">
                  GO
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[9px] font-black text-stone-700 uppercase tracking-[0.5em]">
            © 2024 AMERICAN PROMOTIONAL EVENTS EAST. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 bg-cyan-400 rounded-full spark-animation" />
             <span className="text-[9px] font-black text-stone-700 uppercase tracking-[0.5em]">OPERATIONAL STATUS: READY FOR LAUNCH</span>
          </div>
        </div>
      </div>

      {/* Background oversized text */}
      <div className="absolute -bottom-20 left-0 w-full text-center pointer-events-none opacity-[0.015]">
        <span className="text-[15rem] font-black uppercase italic leading-none text-white whitespace-nowrap">PYROTECHNIC</span>
      </div>
    </footer>
  );
};

export default Footer;
