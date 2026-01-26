
import React from 'react';
import { Sparkles, Flame, Rocket, Star } from 'lucide-react';

const categories = [
  { name: 'Multishot Aerials', icon: Rocket, color: 'text-cyan-400', desc: 'Massive sky-filling shows in a single fuse.' },
  { name: 'Ground Fountains', icon: Sparkles, color: 'text-amber-400', desc: 'Extended duration displays with vibrant sparks.' },
  { name: 'Reloadable Shells', icon: Flame, color: 'text-red-500', desc: 'Professional level breaks for the enthusiast.' },
  { name: 'Party Assortments', icon: Star, color: 'text-purple-400', desc: 'Curated boxes for the perfect family show.' }
];

const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 md:py-48 bg-stone-900/50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-cyan-400 font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">The Inventory</span>
          <h2 className="text-6xl md:text-9xl font-black text-white mb-10 tracking-tighter uppercase leading-none">The <span className="text-cyan-400">Arsenal.</span></h2>
          <p className="text-stone-500 text-xl font-bold max-w-2xl mx-auto">Wholesale and retail solutions for every scale of celebration.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="group pyro-card p-10 rounded-2xl hover:border-cyan-500 transition-all duration-500 flex flex-col items-center text-center">
              <div className={`${cat.color} mb-8 transition-transform duration-500 group-hover:scale-110`}>
                <cat.icon size={56} strokeWidth={1} />
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-4">{cat.name}</h3>
              <p className="text-stone-400 text-sm leading-relaxed mb-8">{cat.desc}</p>
              <div className="mt-auto pt-8 border-t border-white/5 w-full">
                <a href="#menu" className="text-[10px] font-black uppercase text-cyan-400 tracking-widest cursor-pointer hover:underline">View Categories</a>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Banner */}
        <div className="mt-32 p-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl shadow-2xl overflow-hidden group">
          <div className="bg-[#0B0D17] p-12 md:p-24 rounded-[1.4rem] flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8 leading-none italic">Need A <span className="text-cyan-400">Custom Loadout?</span></h3>
              <p className="text-stone-400 text-xl font-medium max-w-xl mx-auto lg:mx-0">
                Contact our logistics team for bulk wholesale pricing and custom promotional assortments.
              </p>
            </div>
            <a href="tel:2567645161" className="bg-cyan-500 text-black px-16 py-8 rounded-full font-black uppercase tracking-[0.25em] text-xs hover:bg-white transition-all shadow-2xl active:scale-95 whitespace-nowrap">
              Call Warehouse
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
