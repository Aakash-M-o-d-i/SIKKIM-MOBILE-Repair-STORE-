import React, { useState } from 'react';
import frontGate from '../assets/front_gate.png';

export default function ContactView({ theme }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Branding & Strategy',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: 'Branding & Strategy',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="view-enter view-enter-active">
      
      {/* Contact Hero Header */}
      <section className="bg-primary py-20 px-margin-mobile md:px-margin-desktop border-b-4 border-black relative overflow-hidden text-left">
        <div className="absolute top-10 right-10 opacity-15 hidden lg:block select-none pointer-events-none">
          <span className="material-symbols-outlined text-[200px] text-white">star_rate</span>
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-display font-black text-6xl md:text-8xl text-white uppercase leading-none mb-6">
              GET IN <br /> <span className="text-secondary-fixed italic">TOUCH</span>
            </h1>
            <p className="text-white/95 font-body text-body-lg max-w-md mb-8 uppercase leading-relaxed font-semibold">
              WE ARE READY TO SOLVE YOUR HARDWARE FAILURES AND ANOMALIES. CONTACT SIKKIM MOBILE STORE EXPERTS TODAY FOR IMMEDIATE ACTION.
            </p>
            <div className="flex flex-wrap gap-4 font-display font-black uppercase text-xs">
              <span className={`px-4 py-1.5 border-2 transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-black text-white border-white' 
                  : 'bg-white text-black border-black'
              }`}>Surgically Accurate</span>
              <span className={`px-4 py-1.5 border-2 transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-black text-white border-white' 
                  : 'bg-white text-black border-black'
              }`}>Direct Diagnostics</span>
              <span className={`px-4 py-1.5 border-2 transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-black text-white border-white' 
                  : 'bg-white text-black border-black'
              }`}>OEM Sourced</span>
            </div>
          </div>

          {/* Hero Hover Grayscale Image */}
          <div className="relative select-none">
            <img 
              alt="SIKKIM MOBILE STORE professional service team workshop" 
              className="w-full aspect-[4/3] object-cover border-4 border-black transition-all duration-500 shadow-[16px_16px_0px_0px_rgba(212,255,0,1)]" 
              src={frontGate} 
            />
          </div>
        </div>
      </section>

      {/* Main Grid: Details + Form */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16">
            
            {/* Info Cards (Email, Call, Map) */}
            <div className="lg:col-span-1 space-y-8 select-none">
              
              {/* Address Box */}
              <div className="border-4 border-white p-8 bg-zinc-900 brutal-shadow text-left hover:-translate-y-1.5 transition-transform duration-300">
                <div className="bg-secondary-fixed text-black w-12 h-12 flex items-center justify-center mb-6 border-2 border-black">
                  <span className="material-symbols-outlined font-black">pin_drop</span>
                </div>
                <h3 className="font-display font-black text-xl uppercase mb-2 text-white">Visit Us</h3>
                <p className="text-zinc-500 font-body text-xs font-semibold uppercase leading-relaxed mb-4">
                  NH10, opposite BSNL exchange office, Gangtok, Sikkim 737101
                </p>
                <span className="font-display font-black text-secondary-fixed text-xs uppercase">
                  Main Market Hub
                </span>
              </div>

              {/* Call Box */}
              <div className="border-4 border-white p-8 bg-zinc-900 brutal-shadow text-left hover:-translate-y-1.5 transition-transform duration-300">
                <div className="bg-secondary-fixed text-black w-12 h-12 flex items-center justify-center mb-6 border-2 border-black">
                  <span className="material-symbols-outlined font-black">call</span>
                </div>
                <h3 className="font-display font-black text-xl uppercase mb-2 text-white">Call Us</h3>
                <p className="text-zinc-500 font-body text-xs font-semibold uppercase leading-relaxed mb-4">
                  Direct connection line (Mon - Sat, 9am to 8pm).
                </p>
                <a className="font-display font-black text-secondary-fixed text-base sm:text-lg underline" href="tel:+917029497753">
                  +91 7029497753
                </a>
              </div>

              {/* Stylized Google Map Frame */}
              <div className="space-y-4">
                <div className="border-4 border-white p-2 bg-[#131313] brutal-shadow h-[280px] overflow-hidden">
                  <iframe 
                    title="SIKKIM MOBILE STORE Location Map"
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight="0" 
                    marginWidth="0" 
                    src="https://maps.google.com/maps?q=SIKKIM+MOBILE+STORE&amp;ftid=0x39e6a57af9c29257:0xd3b719c9e5385c6f&amp;hl=en&amp;t=&amp;z=16&amp;ie=UTF8&amp;iwloc=B&amp;output=embed" 
                    className="w-full h-full grayscale filter contrast-125 hover:filter-none transition-all duration-500"
                  />
                </div>
                <a 
                  href="https://www.google.com/maps/dir//SIKKIM+MOBILE+STORE,+NH10,+opposite+BSNL+exchange+office,+Gangtok,+Sikkim+737101/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x39e6a57af9c29257:0xd3b719c9e5385c6f?sa=X&amp;ved=1t:57443&amp;ictx=111" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full bg-secondary-fixed text-black border-2 border-black py-4 font-display font-black text-center text-xs uppercase hover:bg-white transition-all active:translate-y-1 block brutal-shadow-white"
                >
                  LAUNCH GOOGLE DIRECTIONS
                </a>
              </div>

            </div>

            {/* Interactive Contact Form Box */}
            <div className="lg:col-span-2 text-left">
              <div className="bg-zinc-900 p-8 sm:p-10 border-4 border-secondary-fixed relative brutal-shadow">
                
                {/* Title */}
                <h2 className="font-display font-black text-3xl sm:text-4xl uppercase mb-10 leading-none text-white">
                  LET'S FIX YOUR <br /> <span className="text-secondary-fixed italic">TECH SYSTEMS.</span>
                </h2>

                {submitted ? (
                  <div className="py-16 text-center select-none">
                    <span className="material-symbols-outlined text-[80px] text-secondary-fixed mb-6 animate-ping">send</span>
                    <h3 className="font-display font-black text-2xl uppercase italic text-white mb-2">INQUIRY DISPATCHED</h3>
                    <p className="text-zinc-400 font-body text-sm font-semibold uppercase max-w-sm mx-auto">
                      Your inquiry has been encrypted and sent straight to our master technicians. We will reach back in seconds.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-display font-bold uppercase text-[11px] tracking-widest text-zinc-300">Your Full Name</label>
                        <input 
                          type="text" 
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-black border-2 border-zinc-700 p-4 font-label-bold uppercase text-white focus:outline-none focus:border-secondary-fixed" 
                          placeholder="John Doe" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-display font-bold uppercase text-[11px] tracking-widest text-zinc-300">Email Address</label>
                        <input 
                          type="email" 
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-black border-2 border-zinc-700 p-4 font-label-bold uppercase text-white focus:outline-none focus:border-secondary-fixed" 
                          placeholder="john@example.com" 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-display font-bold uppercase text-[11px] tracking-widest text-zinc-300">Inquiry Subject</label>
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full bg-black border-2 border-zinc-700 p-4 font-label-bold uppercase text-white focus:outline-none focus:border-secondary-fixed select-none"
                      >
                        <option value="Smartphones">Smartphone Diagnostics</option>
                        <option value="Screen Replacement">Screen & Display Swaps</option>
                        <option value="Battery/Charging">Battery & Charging Port</option>
                        <option value="Accessories">Premium Mobile Accessories</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="font-display font-bold uppercase text-[11px] tracking-widest text-zinc-300">Detailed Message</label>
                      <textarea 
                        required
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full bg-black border-2 border-zinc-700 p-4 font-label-bold uppercase text-white focus:outline-none focus:border-secondary-fixed" 
                        placeholder="Tell us about the issue with your device..." 
                        rows="5"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-secondary-fixed hover:bg-white text-black font-display font-black uppercase py-5 tracking-wider transition-all text-sm border-2 border-black brutal-shadow active:translate-y-1"
                    >
                      SEND INQUIRY
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
