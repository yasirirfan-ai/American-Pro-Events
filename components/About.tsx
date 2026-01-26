
import React from 'react';
import { Box, Target, ShieldCheck, Map } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-48 bg-[#0B0D17] relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1549413204-631168f27666?auto=format&fit=crop&q=80&w=800" 
                alt="Fireworks warehouse" 
                className="w-full h-auto rounded-xl grayscale group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </div>
            {/* Float Badge */}
            <div className="absolute -bottom-10 -left-10 bg-white p-10 shadow-2xl z-20 hidden md:block border-b-8 border-cyan-500">
               <h4 className="text-4xl font-black text-black leading-none uppercase">EAST<br />HQ</h4>
            </div>
          </div>

          <div className="lg:w-1/2">
            <span className="text-cyan-400 font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">The Warehouse Hub</span>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-10 tracking-tighter uppercase leading-[0.85]">Powering <br />The South's <br /><span className="text-cyan-400">Shows.</span></h2>
            
            <p className="text-stone-400 text-lg md:text-xl mb-12 font-medium leading-relaxed italic">
              "American Promotional Events East is the heartbeat of TNT Fireworks in the region. We handle the logistics so you can handle the celebration."
            </p>

            <div className="grid md:grid-cols-2 gap-10">
              {[
                { title: 'Global Supply', desc: 'Direct access to the largest firework inventory in North America.', icon: Box },
                { title: 'Local Precision', desc: 'Strategically based in Florence to serve the entire Eastern seaboard.', icon: Map },
                { title: 'Promotional Reach', desc: 'Custom solutions for festivals, sporting events, and corporate launches.', icon: Target },
                { title: 'Safety Standards', desc: 'AFSL tested and certified for the highest level of consumer safety.', icon: ShieldCheck }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="bg-white/5 p-4 rounded-xl text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-all h-fit">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-tight mb-2">{item.title}</h4>
                    <p className="text-stone-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
