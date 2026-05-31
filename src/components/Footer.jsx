import React, { useState } from 'react';

export default function Footer({ setActiveTab }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="w-full bg-[#0E0E0E] border-t-4 border-secondary-fixed select-none">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter px-margin-mobile md:px-margin-desktop py-section-padding">
        
        {/* Company Bio */}
        <div className="flex flex-col gap-6">
          <div 
            onClick={() => setActiveTab('home')}
            className="font-display text-[44px] md:text-[60px] text-secondary-fixed leading-none uppercase italic font-black cursor-pointer tracking-tighter"
          >
            SIKKIM MOBILE STORE
          </div>
          <p className="font-body text-zinc-400 text-sm md:text-base max-w-md uppercase leading-relaxed font-semibold">
            ALL TYPES OF MOBILE REPAIRING AND ACCESSORIES AND MOBILE SALE.<br />
            NH10 OPP BSNL EXCHANGE OFFICE, GANGTOK, SIKKIM 737101.<br />
            NO : 7029497753
          </p>
          <div className="flex gap-4">
            <button className="w-12 h-12 flex items-center justify-center border-2 border-secondary-fixed text-secondary-fixed hover:bg-secondary-fixed hover:text-black transition-all active:scale-95">
              <span className="material-symbols-outlined">share</span>
            </button>
            <button className="w-12 h-12 flex items-center justify-center border-2 border-secondary-fixed text-secondary-fixed hover:bg-secondary-fixed hover:text-black transition-all active:scale-95">
              <span className="material-symbols-outlined">public</span>
            </button>
          </div>
        </div>

        {/* Links & Newsletter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 mt-8 lg:mt-0">
          
          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="font-display font-black text-secondary-fixed uppercase tracking-wider text-lg italic">
              EXPLORE
            </h4>
            <ul className="space-y-3 font-body text-sm font-semibold uppercase text-zinc-300">
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-secondary-fixed transition-colors">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-secondary-fixed transition-colors">
                  Tech Shop
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('gallery')} className="hover:text-secondary-fixed transition-colors">
                  Work Gallery
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-secondary-fixed transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-secondary-fixed transition-colors">
                  Get In Touch
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="font-display font-black text-secondary-fixed uppercase tracking-wider text-lg italic">
              JOIN THE CORE
            </h4>
            <p className="text-[12px] text-zinc-500 uppercase leading-relaxed">
              BE THE FIRST TO SECURE PREMIUM HARDWARE RESTOCKS AND DEVICE TIPS.
            </p>
            <form onSubmit={handleSubscribe} className="flex border-4 border-white mt-2">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR KEY (EMAIL)"
                className="bg-black text-white p-3 text-xs w-full font-label-bold uppercase placeholder:text-zinc-600 focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-secondary-fixed text-black px-6 font-bold uppercase hover:bg-white hover:text-black transition-colors"
              >
                {subscribed ? 'LOGGED' : 'JOIN'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="px-margin-mobile md:px-margin-desktop py-6 border-t border-zinc-800/40 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-[10px] font-black uppercase tracking-widest gap-2">
        <span>© 2026 SIKKIM MOBILE STORE. ALL RIGHTS RESERVED.</span>
        <span className="text-secondary-fixed">DESIGNED BY AURELIA PRECISION</span>
      </div>
    </footer>
  );
}
