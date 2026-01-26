
import React from 'react';
import { Fish } from 'lucide-react';

const seafoodItems = [
  { name: "Whole Steamed Tilapia", price: "19.95", desc: "Steamed with ginger, scallions, and soy dressing. Market freshness guaranteed." },
  { name: "Salt & Pepper Shrimp", price: "18.50", desc: "Tossed with crispy garlic, red chilies, and spiced sea salt." },
  { name: "Crispy Fried Catfish", price: "15.25", desc: "Southern-style cornmeal breading, fried till golden. Served with tartar sauce." },
  { name: "Snow Crab Leg Bucket", price: "29.95", desc: "One pound of buttery snow crab legs with corn and potatoes." }
];

const Seafood: React.FC = () => {
  return (
    <section id="seafood" className="py-32 md:py-64 bg-navy text-white relative overflow-hidden">
      {/* Abstract wave shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] -mr-96 -mt-96" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -ml-64 -mb-64" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-32 items-start">
          <div className="lg:w-1/3 sticky top-32">
            <div className="inline-block mb-12">
               <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-300 block mb-4">The Catch</span>
               <div className="w-16 h-px bg-white/20" />
            </div>
            
            <h2 className="text-6xl md:text-8xl font-serif italic mb-12 leading-tight">Fresh from <br /><span className="text-blue-300 not-italic">the Sea.</span></h2>
            <p className="text-stone-400 text-lg font-light leading-relaxed mb-16">
              Our seafood is sourced daily and prepared with the same respect for tradition as our wok dishes. A celebration of coastal bounty.
            </p>
            
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center text-blue-300">
                  <Fish size={24} />
               </div>
               <div>
                  <h4 className="font-serif italic text-xl">Fried to order.</h4>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-stone-500">Peak quality guaranteed</p>
               </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid md:grid-cols-2 gap-12 lg:gap-16">
            {seafoodItems.map((item, i) => (
              <div key={i} className="bg-white/5 p-12 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
                <span className="text-blue-300 font-serif italic text-2xl block mb-6">${item.price}</span>
                <h3 className="text-3xl font-serif font-semibold mb-6 group-hover:text-blue-300 transition-colors uppercase tracking-tight">{item.name}</h3>
                <p className="text-stone-400 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
            
            <div className="md:col-span-2 bg-white/5 p-12 rounded-2xl border border-dotted border-white/20 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="text-center md:text-left">
                  <h4 className="text-2xl font-serif italic text-white mb-2 uppercase tracking-wide">Looking for a custom boil?</h4>
                  <p className="text-stone-400 text-sm font-light">Ask our master about the daily off-menu special catch.</p>
               </div>
               <a href="tel:2058330088" className="bg-white text-navy px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-blue-300 transition-all shadow-xl">
                 Order Seafood
               </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Seafood;
