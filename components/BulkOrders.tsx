
import React from 'react';
import { Package, Utensils, Users, ChevronRight, ShoppingBag } from 'lucide-react';

const BulkOrders: React.FC = () => {
  return (
    <section id="bulk" className="py-24 md:py-32 bg-[#8b0000] text-white overflow-hidden relative">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <span className="text-[#e6b400] font-black uppercase tracking-[0.4em] text-xs mb-6 block">Take The Pit Home</span>
            <h2 className="text-5xl md:text-8xl font-black mb-12 leading-[0.9] tracking-tighter uppercase">BBQ By The <br /><span className="text-[#e6b400] italic font-serif capitalize tracking-normal">Pound.</span></h2>
            
            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="bg-stone-900 p-5 rounded-2xl text-[#e6b400] h-fit border border-stone-800 shadow-xl">
                  <Users size={36} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-3 uppercase tracking-tight">Family Reunion Packs</h4>
                  <p className="text-stone-100/70 text-base leading-relaxed font-medium">Feeding a crowd? Our family packs include meat by the pound, quarts of our hand-prepared sides, and all the fixin's.</p>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="bg-stone-900 p-5 rounded-2xl text-[#e6b400] h-fit border border-stone-800 shadow-xl">
                  <ShoppingBag size={36} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-3 uppercase tracking-tight">Bottled Heritage</h4>
                  <p className="text-stone-100/70 text-base leading-relaxed font-medium">Take home a bottle of our legendary mild or hot sauce, or a gallon of our famous Alabama sweet tea.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full max-w-2xl">
            <div className="bg-white text-stone-900 p-12 md:p-20 rounded-[3rem] shadow-2xl relative border-t-[15px] border-[#e6b400]">
              <div className="flex justify-between items-center mb-12">
                <h3 className="text-3xl font-black uppercase tracking-tight">Bulk Carry-Out</h3>
                <div className="bg-stone-100 p-4 rounded-2xl text-[#8b0000]">
                  <Package size={32} />
                </div>
              </div>

              <div className="space-y-8">
                {[
                  { item: 'Pulled Pork (Per lb)', price: '$14.95' },
                  { item: 'Slab of St. Louis Ribs', price: '$24.95' },
                  { item: 'Beef Brisket (Per lb)', price: '$19.95' },
                  { item: 'Famous Cole Slaw (Quart)', price: '$9.50' },
                  { item: 'Potato Salad (Quart)', price: '$9.50' },
                  { item: 'Sweet Tea (Gallon)', price: '$5.25' }
                ].map((bulk, idx) => (
                  <div key={idx} className="flex justify-between items-center pb-5 border-b border-stone-100 group">
                    <span className="font-bold text-stone-600 group-hover:text-[#8b0000] transition-colors uppercase tracking-wide text-sm">{bulk.item}</span>
                    <span className="font-black text-[#8b0000]">{bulk.price}</span>
                  </div>
                ))}
              </div>
              
              <a href="tel:2569745555" className="mt-12 w-full bg-[#8b0000] text-white font-black py-6 rounded-2xl text-sm uppercase tracking-[0.3em] shadow-2xl hover:bg-stone-900 transition-all text-center flex items-center justify-center gap-4 active:scale-95">
                Place Bulk Order <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BulkOrders;
