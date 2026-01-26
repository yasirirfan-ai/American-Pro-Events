import React, { useState } from 'react';
import { Rocket, Flame, Sparkles, Star, Zap, Info } from 'lucide-react';

const fireworksProducts = [
  {
    category: 'Multishot Aerials',
    items: [
      { name: 'Sky High Finale', price: '$45.99', desc: '48 shots of red, white, and blue breaks with crackling finale.', tags: ['Top Seller', 'High Altitude'] },
      { name: 'Midnight Thunder', price: '$38.50', desc: 'Heavy hitting whistles and thunderous reports.', tags: ['Loud', 'Performance'] },
      { name: 'Neon Dreams', price: '$42.99', desc: 'Vibrant cyan and gold pearls with falling leaves effect.', tags: ['Vibrant', 'VFX'] }
    ]
  },
  {
    category: 'Ground Fountains',
    items: [
      { name: 'Crystal Geyser', price: '$12.99', desc: '12-foot tall shower of silver sparks and blue stars.', tags: ['Long Duration'] },
      { name: 'Lava Flow', price: '$15.50', desc: 'Intense red sparks with orange lava effect.', tags: ['Heat', 'Silent'] }
    ]
  },
  {
    category: 'Reloadable Shells',
    items: [
      { name: 'Pro Series 4"', price: '$89.99', desc: 'Box of 6 professional grade shells with canister breaks.', tags: ['Pro Level', 'Huge Breaks'] }
    ]
  }
];

const FireworksMenu: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="menu" className="py-24 md:py-48 bg-[#0B0D17] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-cyan-500/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <span className="text-cyan-400 font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">The Catalog</span>
          <h2 className="text-6xl md:text-8xl font-black text-white mb-10 tracking-tighter uppercase leading-none">Demolition <span className="text-cyan-400">Menu.</span></h2>
          <p className="text-stone-500 text-xl font-bold max-w-2xl mx-auto italic">Pick your payload. Professional grade pyrotechnics for every celebration.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Tabs */}
          <div className="lg:w-1/4 flex lg:flex-col gap-4 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
            {fireworksProducts.map((group, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`whitespace-nowrap px-8 py-6 text-left font-black uppercase tracking-widest text-xs transition-all border-l-4 ${activeTab === idx ? 'border-cyan-400 bg-white/5 text-white' : 'border-transparent text-stone-600 hover:text-white hover:bg-white/5'}`}
              >
                {group.category}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="lg:w-3/4 grid md:grid-cols-2 gap-8">
            {fireworksProducts[activeTab].items.map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-10 rounded-2xl group hover:border-cyan-500/50 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight leading-none group-hover:text-cyan-400 transition-colors">{item.name}</h3>
                  <span className="text-2xl font-black text-cyan-400">{item.price}</span>
                </div>
                <p className="text-stone-400 text-lg mb-8 leading-relaxed">{item.desc}</p>
                <div className="flex flex-wrap gap-3">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-cyan-500/10 text-cyan-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
            
            <div className="bg-gradient-to-br from-cyan-500/20 to-transparent border border-cyan-500/30 p-10 rounded-2xl flex flex-col justify-center items-center text-center">
              <Zap className="text-cyan-400 mb-6" size={48} />
              <h4 className="text-2xl font-black text-white uppercase mb-4">Want More?</h4>
              <p className="text-stone-400 text-sm mb-8">This is just a sample of our 5,000+ unit inventory. Contact us for the full wholesale manifest.</p>
              <a href="tel:2567645161" className="bg-cyan-500 text-black px-10 py-4 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all">Request Full List</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FireworksMenu;
