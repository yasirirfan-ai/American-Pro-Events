
import React from 'react';
import { Camera, Calendar, Zap, Star } from 'lucide-react';

const Events: React.FC = () => {
  return (
    <section id="events" className="py-24 md:py-48 bg-black text-white overflow-hidden relative">
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 blur-[200px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2">
            <span className="text-cyan-400 font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">Promotional Displays</span>
            <h2 className="text-7xl md:text-[10rem] font-black mb-12 leading-[0.8] tracking-tighter uppercase italic">Show <br /><span className="text-cyan-400 glow-text">Stopper.</span></h2>
            <p className="text-stone-300 text-2xl md:text-4xl font-black italic max-w-xl leading-tight mb-12">
              From stadium launches to city-wide festivals. We are the architects of impact.
            </p>
            <div className="grid grid-cols-2 gap-8 w-full max-w-md">
              <div className="pyro-card p-8 rounded-2xl border-cyan-500/30">
                 <Calendar size={28} className="text-cyan-400 mb-4" />
                 <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 block mb-2">Events Yearly</span>
                 <span className="text-4xl font-black">450+</span>
              </div>
              <div className="pyro-card p-8 rounded-2xl border-cyan-500/30">
                 <Camera size={28} className="text-cyan-400 mb-4" />
                 <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 block mb-2">Live Viewers</span>
                 <span className="text-4xl font-black">2M+</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            {[
              { title: 'Choreographed Shows', desc: 'Music-synchronized pyrotechnics for an immersive emotional experience.', icon: Star },
              { title: 'High-Impact Promotions', desc: 'Custom signage and displays to draw massive crowds to your location.', icon: Zap }
            ].map((item, i) => (
              <div key={i} className="pyro-card p-12 rounded-3xl group hover:border-cyan-400 transition-all">
                <div className="flex items-center gap-6 mb-8">
                  <div className="bg-cyan-500 p-4 rounded-xl text-black transition-transform group-hover:rotate-12">
                    <item.icon size={32} />
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tight italic">{item.title}</h3>
                </div>
                <p className="text-stone-400 text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
