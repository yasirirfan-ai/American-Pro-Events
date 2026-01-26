
import React from 'react';
import { Layers, Zap } from 'lucide-react';

const Rings: React.FC = () => {
  return (
    <section id="rings" className="py-24 md:py-48 bg-[#FF4D00] text-black overflow-hidden relative">
      <div className="absolute top-0 right-0 p-24 opacity-10">
        <Layers size={400} strokeWidth={4} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="bg-black text-[#FF4D00] px-4 py-1 font-black text-[10px] uppercase tracking-[0.4em] mb-8">Namesake Side</div>
            <h2 className="text-7xl md:text-[10rem] font-black mb-12 leading-[0.8] tracking-tighter uppercase italic">The <br />Rings.</h2>
            <p className="text-black text-2xl md:text-4xl font-black italic max-w-xl leading-tight mb-12">
              Hand-cut. Jumbo Spanish Onions. Doubled-battered. Gold-fried. 
            </p>
            <div className="grid grid-cols-2 gap-8 w-full max-w-md">
              <div className="bg-black text-white p-8 rounded-sm shadow-2xl">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4FF00] block mb-2">The Small</span>
                 <span className="text-4xl font-black">$5.50</span>
              </div>
              <div className="bg-black text-white p-8 rounded-sm shadow-2xl">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4FF00] block mb-2">The Large</span>
                 <span className="text-4xl font-black">$8.25</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-black/10 rounded-full blur-2xl group-hover:bg-black/20 transition-all" />
              <img 
                src="https://images.unsplash.com/photo-1639122611105-0723860000a6?auto=format&fit=crop&q=80&w=800" 
                alt="Onion Rings" 
                className="w-full h-auto rounded-sm relative z-10 shadow-2xl grayscale contrast-125 hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-12 shadow-2xl z-20 hidden md:block rotate-3">
                 <Zap size={48} className="text-[#FF4D00] mb-4" />
                 <h4 className="text-3xl font-black uppercase tracking-tighter italic">CRUNCH <br />LEVEL 100.</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rings;
