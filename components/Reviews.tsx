
import React from 'react';
import { Star, Quote, UserCircle } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Millwood',
    date: '2 weeks ago',
    rating: 5,
    text: "The best buffet in Alabama, hands down. The fried chicken is perfection and the coconut cream pie is something I dream about. Always feel at home here.",
  },
  {
    name: 'David Thompson',
    date: '1 month ago',
    rating: 5,
    text: "We drive 45 minutes just for the Sunday roast beef and the buffet. Worth every mile. Genuine southern hospitality that you just can't find anymore.",
  },
  {
    name: 'Linda G.',
    date: '3 months ago',
    rating: 5,
    text: "I bought three whole pies for Thanksgiving and my family was in heaven. The service is always friendly and the food is consistently amazing.",
  },
];

const Reviews: React.FC = () => {
  return (
    <section className="py-32 md:py-48 bg-stone-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#a5a58d]/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#6b705c]/5 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none" />
      
      <div className="container mx-auto px-8 md:px-12 relative z-10">
        <div className="text-center mb-32">
          <span className="text-[#a5a58d] font-bold uppercase tracking-[0.5em] text-[10px] mb-8 block">Friendly Feedback</span>
          <h2 className="text-6xl md:text-9xl font-bold text-white mb-10 tracking-tighter uppercase">From Our <br /><span className="text-[#a5a58d] font-handwritten italic lowercase font-normal tracking-normal normal-case">Regulars.</span></h2>
          <div className="flex items-center justify-center gap-6">
            <div className="flex text-[#a5a58d] gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={32} fill="currentColor" />)}
            </div>
            <span className="text-4xl font-bold text-white tracking-tighter">4.9 Stars</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-14 rounded-[4rem] rounded-tr-none flex flex-col justify-between hover:-translate-y-4 transition-all duration-700 shadow-2xl">
              <div>
                <div className="bg-stone-50 w-20 h-20 rounded-2xl flex items-center justify-center text-[#a5a58d] mb-10">
                   <Quote size={40} />
                </div>
                <p className="text-stone-900 text-xl md:text-2xl leading-relaxed italic font-bold">"{review.text}"</p>
              </div>
              <div className="flex items-center gap-5 pt-12 mt-12 border-t border-stone-50">
                <div className="bg-stone-900 p-4 rounded-2xl text-white">
                  <UserCircle size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-lg uppercase tracking-tight leading-none mb-1">{review.name}</h4>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
