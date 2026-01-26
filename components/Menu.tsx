
import React, { useState } from 'react';
import { Flame, Star, Trophy } from 'lucide-react';

const flavors = [
  { name: 'Atomic Ghost', heat: 5, color: 'text-red-600', desc: 'Not for the faint of heart. Proceed with caution.' },
  { name: 'Honey Sriracha', heat: 3, color: 'text-orange-500', desc: 'The perfect balance of sweet and stinging heat.' },
  { name: 'Lemon Pepper Wet', heat: 1, color: 'text-yellow-400', desc: 'A Birmingham classic. Buttery, zesty, and legendary.' },
  { name: 'Mango Habanero', heat: 4, color: 'text-orange-600', desc: 'Tropical fruit meets a serious kick.' },
  { name: 'Garlic Parmesan', heat: 0, color: 'text-stone-400', desc: 'Creamy, savory, and loaded with roasted garlic.' },
  { name: 'Traditional BBQ', heat: 1, color: 'text-amber-700', desc: 'Smoky, sweet, and perfectly caramelized.' }
];

const Menu: React.FC = () => {
  const [activeFlavor, setActiveFlavor] = useState(0);

  return (
    <section id="menu" className="py-24 md:py-48 bg-stone-950 relative overflow-hidden asymmetric-clip">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <span className="text-[#FF4D00] font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">The Glaze Gallery</span>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-10 tracking-tighter uppercase leading-[0.85]">Choose <br />Your <br /><span className="text-white border-b-8 border-[#D4FF00]">Weapon.</span></h2>
            <p className="text-stone-500 text-lg mb-12">Pick a flavor profile that matches your vibe. From zero to atomic.</p>
            
            <div className="hidden lg:block space-y-4">
               {flavors.map((f, i) => (
                 <button 
                  key={i} 
                  onClick={() => setActiveFlavor(i)}
                  className={`w-full text-left px-6 py-4 font-black uppercase tracking-widest text-xs transition-all border-l-4 ${activeFlavor === i ? 'border-[#FF4D00] bg-stone-900 text-white' : 'border-transparent text-stone-600 hover:text-white'}`}
                 >
                   {f.name}
                 </button>
               ))}
            </div>
          </div>

          <div className="lg:w-2/3 flex flex-col gap-12">
            <div className="bg-stone-900 p-12 md:p-20 rounded-sm neon-border relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-10 opacity-5">
                 <Flame size={200} />
               </div>
               
               <div className="relative z-10">
                 <div className="flex items-center gap-4 mb-8">
                   <div className="flex text-[#FF4D00]">
                     {[...Array(5)].map((_, i) => (
                       <Flame key={i} size={24} fill={i < flavors[activeFlavor].heat ? 'currentColor' : 'none'} className={i < flavors[activeFlavor].heat ? '' : 'text-stone-800'} />
                     ))}
                   </div>
                   <span className="text-[10px] font-black text-[#D4FF00] uppercase tracking-widest">Heat Level: {flavors[activeFlavor].heat}/5</span>
                 </div>
                 
                 <h3 className={`text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6 ${flavors[activeFlavor].color}`}>{flavors[activeFlavor].name}</h3>
                 <p className="text-stone-300 text-xl md:text-2xl font-medium leading-relaxed mb-12 max-w-xl">{flavors[activeFlavor].desc}</p>
                 
                 <div className="flex flex-wrap gap-8 pt-12 border-t border-stone-800">
                    <div className="flex items-center gap-3">
                       <Trophy size={20} className="text-[#D4FF00]" />
                       <span className="text-[10px] font-black uppercase text-white tracking-widest">Top Rated Flavor</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <Star size={20} className="text-[#D4FF00]" />
                       <span className="text-[10px] font-black uppercase text-white tracking-widest">Cooked Fresh</span>
                    </div>
                 </div>
               </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
               <div className="bg-white p-8 rounded-sm text-black flex flex-col justify-between group hover:bg-[#D4FF00] transition-all">
                  <h4 className="text-3xl font-black uppercase tracking-tighter mb-4">6 Piece</h4>
                  <span className="text-2xl font-black">$8.99</span>
                  <div className="mt-8 h-1 bg-black w-1/4 group-hover:w-full transition-all" />
               </div>
               <div className="bg-[#FF4D00] p-8 rounded-sm text-white flex flex-col justify-between group hover:bg-black transition-all">
                  <h4 className="text-3xl font-black uppercase tracking-tighter mb-4">12 Piece</h4>
                  <span className="text-2xl font-black">$16.50</span>
                  <div className="mt-8 h-1 bg-white w-1/4 group-hover:w-full transition-all" />
               </div>
               <div className="bg-stone-900 p-8 rounded-sm text-white flex flex-col justify-between group hover:bg-white hover:text-black transition-all border border-stone-800">
                  <h4 className="text-3xl font-black uppercase tracking-tighter mb-4">24 Piece</h4>
                  <span className="text-2xl font-black">$29.99</span>
                  <div className="mt-8 h-1 bg-[#FF4D00] w-1/4 group-hover:w-full transition-all" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
