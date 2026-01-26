
import React from 'react';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0B0D17]" />
        <img 
          src="https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&q=80&w=1600" 
          className="w-full h-full object-cover opacity-40 scale-105"
          alt="Fireworks explosion"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center lg:text-left">
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-3 mb-8 bg-white/10 border border-white/20 px-6 py-2 rounded-full backdrop-blur-md">
            <Sparkles size={16} className="text-cyan-400" />
            <span className="text-cyan-100 font-bold uppercase tracking-[0.3em] text-[10px]">America's Best Since 1961</span>
          </div>
          
          <h1 className="text-6xl md:text-[9rem] font-black mb-8 leading-[0.85] tracking-tighter text-white uppercase italic">
            LIGHT UP <br />
            <span className="text-cyan-400 glow-text">THE NIGHT.</span>
          </h1>
          
          <p className="text-xl md:text-3xl mb-12 text-stone-300 font-light max-w-3xl leading-tight">
            The Southeast's premier hub for professional-grade fireworks and promotional event displays. We don't just sell fireworks; we build memories.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            <a 
              href="#products" 
              className="bg-cyan-500 text-black px-12 py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-white transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(0,245,255,0.4)]"
            >
              Browse Catalog <Zap size={18} />
            </a>
            <a 
              href="#events" 
              className="border-2 border-white text-white px-12 py-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3"
            >
              Event Solutions <ArrowRight size={18} />
            </a>
          </div>

          <div className="mt-24 flex flex-wrap gap-12 justify-center lg:justify-start">
            {[
              { label: 'Display Units', val: '5,000+' },
              { label: 'Pyro Technicians', val: '50+' },
              { label: 'Safety Verified', val: '100%' }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center lg:items-start">
                <span className="text-4xl font-black text-white glow-text">{stat.val}</span>
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pyro Spark Particle Decoration */}
      <div className="absolute right-0 bottom-0 w-1/3 h-2/3 pointer-events-none opacity-20 hidden lg:block">
        <div className="w-full h-full bg-gradient-radial from-cyan-500/20 to-transparent blur-3xl" />
      </div>
    </div>
  );
};

export default Hero;
