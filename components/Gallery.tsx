
import React from 'react';
import { Camera, Heart } from 'lucide-react';

const images = [
  { src: 'https://images.unsplash.com/photo-1572383664879-ac1e4a7c50f1?auto=format&fit=crop&q=80&w=800', span: 'col-span-2 row-span-2', title: 'Famous Apple Pie' },
  { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 row-span-1', title: 'Home-style Pot Roast' },
  { src: 'https://images.unsplash.com/photo-1589113103503-49479911d95f?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 row-span-1', title: 'Fresh Cornbread' },
  { src: 'https://images.unsplash.com/photo-1547928576-a4a33237eceb?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 row-span-2', title: 'The Old Cookstove' },
  { src: 'https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&q=80&w=800', span: 'col-span-2 row-span-1', title: 'Coconut Cream Pie' },
];

const Gallery: React.FC = () => {
  return (
    <section className="py-32 md:py-48 bg-white overflow-hidden relative">
      <div className="container mx-auto px-8 md:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
          <div className="max-w-2xl text-center md:text-left">
            <span className="text-[#6b705c] font-bold uppercase tracking-[0.5em] text-[10px] mb-6 block">Our Dessert Pantry</span>
            <h2 className="text-6xl md:text-8xl font-bold text-stone-900 mb-8 tracking-tighter uppercase">Homemade <br /><span className="text-[#a5a58d]">Tradition.</span></h2>
            <p className="text-stone-400 text-xl font-medium">A look into our warm, welcoming kitchen and legendary desserts.</p>
          </div>
          <div className="flex gap-4">
            <a href="#" className="flex items-center gap-3 bg-stone-900 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-stone-800 transition-all shadow-xl">
               <Camera size={18} /> Our Scrapbook
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 auto-rows-[250px] md:auto-rows-[350px]">
          {images.map((img, index) => (
            <div key={index} className={`${img.span} overflow-hidden rounded-[3rem] group relative shadow-xl`}>
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10">
                <span className="text-[#a5a58d] font-bold text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Heart size={12} fill="currentColor" /> Kitchen Favorite
                </span>
                <h4 className="text-white text-3xl font-bold tracking-tighter uppercase leading-none">{img.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
