
import React from 'react';
import { MapPin, Phone, Clock, Mail, ChevronRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-48 bg-[#0B0D17] text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24 items-stretch">
          <div className="lg:w-1/2 flex flex-col">
            <span className="text-cyan-400 font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">Visit Ground Zero</span>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-16 tracking-tighter uppercase leading-[0.85]">Launch <br />From <br /><span className="text-cyan-400">Florence.</span></h2>
            
            <div className="grid sm:grid-cols-2 gap-12 mb-20">
              <div className="flex flex-col items-start gap-8 group">
                <div className="bg-white/5 p-6 rounded-2xl text-cyan-400 h-fit border border-white/10 transition-all group-hover:bg-cyan-400 group-hover:text-black">
                  <MapPin size={36} />
                </div>
                <div>
                  <h4 className="font-black text-stone-500 mb-4 uppercase text-[10px] tracking-[0.3em]">HQ Address</h4>
                  <p className="text-white text-3xl leading-tight font-black italic uppercase">4511 Helton Dr<br />Florence, AL 35630</p>
                  <a href="https://maps.google.com/?q=American+Promotional+Events+Florence+AL" target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-[10px] font-black uppercase tracking-widest mt-8 flex items-center gap-4 hover:underline">Get Directions <ChevronRight size={18} /></a>
                </div>
              </div>

              <div className="flex flex-col items-start gap-8 group">
                <div className="bg-white/5 p-6 rounded-2xl text-white h-fit border border-white/10 transition-all group-hover:bg-white group-hover:text-black">
                  <Phone size={36} />
                </div>
                <div>
                  <h4 className="font-black text-stone-500 mb-4 uppercase text-[10px] tracking-[0.3em]">Contact Line</h4>
                  <a href="tel:2567645161" className="text-white text-4xl font-black block hover:text-cyan-400 transition-colors tracking-tighter leading-none mb-4">(256) 764-5161</a>
                  <p className="text-cyan-400 text-[9px] font-black uppercase tracking-[0.3em] italic">Open Weekdays 8-5</p>
                </div>
              </div>
            </div>

            <div className="pyro-card p-12 border-l-8 border-cyan-400 mt-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div>
                    <span className="text-[10px] font-black text-stone-500 uppercase tracking-widest block mb-4">Monday - Friday</span>
                    <span className="text-2xl font-black text-white italic">08:00 - 17:00</span>
                 </div>
                 <div>
                    <span className="text-[10px] font-black text-stone-500 uppercase tracking-widest block mb-4">Weekend Availability</span>
                    <span className="text-2xl font-black text-white italic">By Appointment Only</span>
                 </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 min-h-[500px] h-auto grayscale invert contrast-125 border-4 border-cyan-500/20 rounded-3xl overflow-hidden opacity-60 hover:opacity-100 transition-opacity">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.5678!2d-87.64!3d34.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887d1bbbbbbb%3A0x0000000000000000!2s4511+Helton+Dr+Florence+AL!5e0!3m2!1sen!2sus!4v1234567890" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="American Promotional Events Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
