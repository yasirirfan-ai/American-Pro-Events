
import React from 'react';
import { Truck, Users, LayoutGrid, ChevronRight, Briefcase, Zap } from 'lucide-react';

const Catering: React.FC = () => {
  return (
    <section id="catering" className="py-24 md:py-48 bg-urban-emerald text-white overflow-hidden relative">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2">
            <span className="text-emerald-200 font-black uppercase tracking-[0.4em] text-[11px] mb-8 block">Corporate Solutions</span>
            <h2 className="text-6xl md:text-[9rem] font-black mb-12 leading-[0.8] tracking-tighter uppercase">Power <br /><span className="text-stone-100/50">Lunch.</span></h2>
            
            <div className="space-y-16">
              <div className="flex gap-10 group">
                <div className="bg-white/10 p-6 rounded-[2.5rem] text-white h-fit border border-white/20 shadow-2xl transition-all group-hover:bg-white group-hover:text-urban-emerald">
                  <Briefcase size={40} />
                </div>
                <div>
                  <h4 className="text-3xl font-black mb-4 uppercase tracking-tight">Executive Boxes</h4>
                  <p className="text-emerald-100/70 text-lg leading-relaxed font-medium">Simplify your corporate meetings with individually packaged meals. Organized by name and dietary preference for a seamless lunch break.</p>
                </div>
              </div>
              <div className="flex gap-10 group">
                <div className="bg-white/10 p-6 rounded-[2.5rem] text-white h-fit border border-white/20 shadow-2xl transition-all group-hover:bg-white group-hover:text-urban-emerald">
                  <LayoutGrid size={40} />
                </div>
                <div>
                  <h4 className="text-3xl font-black mb-4 uppercase tracking-tight">Artisan Platters</h4>
                  <p className="text-emerald-100/70 text-lg leading-relaxed font-medium">Perfect for mixers and collaborative events. Our tiered platters provide a diverse spread of our most popular sandwiches and wraps.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full max-w-2xl">
            <div className="bg-white text-stone-900 p-12 md:p-20 rounded-[4rem] shadow-[0_60px_100px_-30px_rgba(0,0,0,0.4)] relative border-b-[20px] border-stone-900">
              <div className="flex justify-between items-center mb-16">
                <h3 className="text-4xl font-black uppercase tracking-tight">Catering Board</h3>
                <div className="bg-emerald-50 p-5 rounded-3xl text-urban-emerald">
                  <Truck size={36} />
                </div>
              </div>

              <div className="space-y-10">
                {[
                  { item: 'Standard Boxed Lunch', price: 'from $14.50' },
                  { item: 'Assorted Sandwich Platter (Serves 10)', price: '$115.00' },
                  { item: 'Executive Boxed Lunch', price: 'from $17.50' },
                  { item: 'House Salad Bowl (Serves 15)', price: '$55.00' },
                  { item: 'Dessert Tray Assortment', price: '$35.00' },
                  { item: 'Gallon Drinks (Tea/Lemonade)', price: '$10.50' }
                ].map((tier, idx) => (
                  <div key={idx} className="flex justify-between items-center pb-6 border-b border-stone-100 group">
                    <span className="font-bold text-stone-500 group-hover:text-urban-emerald transition-colors uppercase tracking-widest text-xs">{tier.item}</span>
                    <span className="font-black text-stone-900 text-lg">{tier.price}</span>
                  </div>
                ))}
              </div>
              
              <a href="tel:2053224444" className="mt-16 w-full bg-stone-900 text-white font-black py-8 rounded-[2rem] text-[10px] uppercase tracking-[0.4em] shadow-2xl hover:bg-urban-emerald transition-all text-center flex items-center justify-center gap-4 active:scale-95">
                Inquire <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Catering;
