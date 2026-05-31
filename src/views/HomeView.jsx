import React from 'react';
import Marquee from '../components/Marquee';
import workshopBench from '../assets/workshop_bench.png';
import accessoriesRack from '../assets/accessories_rack.png';
import shopShowcase from '../assets/shop_showcase.jpg';
import shopCases from '../assets/shop_cases.jpg';

export default function HomeView({ setActiveTab, setIsBookingOpen }) {
  const brandPillars = [
    "Smartphone Repair",
    "Smartphone Upgrades",
    "Data Recovery",
    "Board Microsoldering",
    "Screen Replacement",
    "Premium Tech Sales"
  ];

  return (
    <div className="view-enter view-enter-active">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-margin-mobile md:px-margin-desktop bg-primary overflow-hidden border-b-4 border-black">
        {/* Decorative Background Text */}
        <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 opacity-15 select-none pointer-events-none hidden lg:block">
          <span className="font-display text-[150px] font-black text-white block leading-none">REPAIR</span>
          <span className="font-display text-[150px] font-black text-secondary-fixed block leading-none">EXPERTS</span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12 py-16">
          <div className="max-w-2xl">
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-secondary-fixed text-black px-4 py-1.5 font-label-bold text-xs uppercase tracking-widest font-black">
                SIKKIM MOBILE STORE
              </span>
              <span className="bg-white text-black px-4 py-1.5 font-label-bold text-xs uppercase tracking-widest font-black">
                NH10 OPP BSNL EXCHANGE OFFICE
              </span>
              <span className="bg-black text-secondary-fixed border-2 border-secondary-fixed px-4 py-1 font-label-bold text-[11px] uppercase tracking-widest font-black">
                TEL: 7029497753
              </span>
            </div>
            <h1 className="font-display font-black text-[36px] sm:text-[64px] md:text-display-2xl uppercase leading-[0.9] text-white mb-8">
              SIKKIM <br />
              <span className="text-secondary-fixed">MOBILE</span> <br />
              <span className="text-outline">STORE</span>
            </h1>
            <p className="font-body text-body-lg text-white/95 mb-10 max-w-lg border-l-4 border-secondary-fixed pl-6 leading-relaxed uppercase font-semibold">
              ALL TYPES OF MOBILE REPAIRING AND ACCESSORIES AND MOBILE SALE. WE DON'T JUST REPAIR MOBILE DEVICES. WE ENGINEER DURABILITY.
            </p>
            <div className="flex flex-wrap gap-4 select-none">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="bg-secondary-fixed text-black px-8 py-4 font-display font-black text-lg uppercase hover:bg-white border-2 border-black active:translate-y-1 transition-all brutal-shadow"
              >
                BOOK A REPAIR
              </button>
              <button 
                onClick={() => setActiveTab('shop')}
                className="heavy-border-white text-white px-8 py-4 font-display font-black text-lg uppercase hover:bg-white hover:text-primary transition-all active:translate-y-1"
              >
                SHOP MOBILES
              </button>
            </div>
          </div>

          {/* Hero Hover Card (Grayscale & Rotation & Zoom) */}
          <div className="relative block lg:block mt-8 lg:mt-0 select-none max-w-xl mx-auto w-full">
            <div className="heavy-border bg-black p-4 -rotate-3 hover:rotate-0 hover:border-white transition-all duration-500 brutal-shadow group cursor-pointer">
              <div className="overflow-hidden w-full h-[380px] sm:h-[480px] lg:h-[560px] border-2 border-black bg-zinc-950">
                <img 
                  alt="Sikkim Mobile Store Interior Showcase" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={shopShowcase}
                />
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 sm:w-32 sm:h-32 bg-secondary-fixed rounded-full flex items-center justify-center animate-pulse border-4 border-black z-10 shadow-lg">
              <span className="material-symbols-outlined text-[40px] sm:text-[56px] text-black">verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite scrolling branding bar */}
      <Marquee textItems={brandPillars} />

      {/* Info Grid Section */}
      <section className="bg-black py-20 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-4 border-secondary-fixed">
            <div className="p-10 border-b-4 md:border-b-0 md:border-r-4 border-secondary-fixed group hover:bg-secondary-fixed transition-colors">
              <span className="font-display font-black text-secondary-fixed group-hover:text-black opacity-30 block mb-4 text-4xl italic">01</span>
              <h3 className="font-display font-black text-2xl text-white group-hover:text-black mb-4 uppercase italic">ELITE SQUAD</h3>
              <p className="text-white group-hover:text-black font-body font-semibold uppercase text-sm leading-snug">
                Expert technicians trained in high-magnification hardware restoration and micro-soldering operations.
              </p>
            </div>
            <div className="p-10 border-b-4 md:border-b-0 md:border-r-4 border-secondary-fixed bg-secondary-fixed">
              <span className="font-display font-black text-black opacity-30 block mb-4 text-4xl italic">02</span>
              <h3 className="font-display font-black text-2xl text-black mb-4 uppercase italic">FAST TRACK</h3>
              <p className="text-black font-body font-semibold uppercase text-sm leading-snug">
                Avg. 60 minute turnaround times for smartphones, iPads, and essential mission-critical devices.
              </p>
            </div>
            <div className="p-10 group hover:bg-secondary-fixed transition-colors">
              <span className="font-display font-black text-secondary-fixed group-hover:text-black opacity-30 block mb-4 text-4xl italic">03</span>
              <h3 className="font-display font-black text-2xl text-white group-hover:text-black mb-4 uppercase italic">SECURED</h3>
              <p className="text-white group-hover:text-black font-body font-semibold uppercase text-sm leading-snug">
                Zero-compromise customer data privacy guidelines and hardware diagnostics handling protocols.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bento-style Stats Grid */}
      <section className="bg-primary py-20 border-y-8 border-black px-margin-mobile md:px-margin-desktop">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center bg-black/30 p-6 border-2 border-white backdrop-blur-sm">
            <div className="text-secondary-fixed font-display text-[56px] sm:text-[72px] font-black italic leading-none">1.2K+</div>
            <div className="font-display font-black text-white uppercase tracking-widest text-xs sm:text-sm mt-2">DEVICES RESTORED</div>
          </div>
          <div className="text-center bg-black/30 p-6 border-2 border-white backdrop-blur-sm">
            <div className="text-secondary-fixed font-display text-[56px] sm:text-[72px] font-black italic leading-none">1.5K+</div>
            <div className="font-display font-black text-white uppercase tracking-widest text-xs sm:text-sm mt-2">HAPPY CLIENTS</div>
          </div>
          <div className="text-center bg-black/30 p-6 border-2 border-white backdrop-blur-sm">
            <div className="text-secondary-fixed font-display text-[56px] sm:text-[72px] font-black italic leading-none">99.8%</div>
            <div className="font-display font-black text-white uppercase tracking-widest text-xs sm:text-sm mt-2">SUCCESS DIAGNOSTICS</div>
          </div>
          <div className="text-center bg-black/30 p-6 border-2 border-white backdrop-blur-sm">
            <div className="text-secondary-fixed font-display text-[56px] sm:text-[72px] font-black italic leading-none">90D</div>
            <div className="font-display font-black text-white uppercase tracking-widest text-xs sm:text-sm mt-2">PARTS WARRANTY</div>
          </div>
        </div>
      </section>

      {/* Quality Metric Section */}
      <section className="bg-[#131313] py-20 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Showcase Card */}
          <div className="relative order-2 lg:order-1 select-none">
            <div className="heavy-border border-white bg-black p-2 brutal-shadow-neon relative z-10 max-w-md mx-auto">
              <img 
                alt="High accuracy electronic motherboard diagnosis under microscope" 
                className="w-full aspect-[4/5] object-cover transition-all duration-500" 
                src={shopCases} 
              />
            </div>
            <div className="absolute bottom-6 right-6 bg-black text-secondary-fixed p-6 border-4 border-secondary-fixed z-20 brutal-shadow">
              <div className="text-4xl sm:text-5xl font-display font-black italic leading-none">14+</div>
              <div className="text-[10px] font-display font-black uppercase mt-1 tracking-wider">Years of Grit</div>
            </div>
          </div>

          {/* Copy and Actions */}
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-6 uppercase italic leading-none">
              QUALITY IS OUR <span className="bg-black text-secondary-fixed px-3 inline-block transform -skew-x-6">ONLY</span> METRIC
            </h2>
            <p className="font-body text-zinc-300 text-lg sm:text-xl font-bold leading-relaxed uppercase">
              SIKKIM MOBILE STORE STANDS AS THE ELITE SERVICE DESTINATION FOR ALL TYPES OF MOBILE REPAIRING, PREMIUM ACCESSORIES SOURCING, AND HIGH-PERFORMANCE SMARTPHONE SALES.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-6 p-6 border-4 border-zinc-700 bg-black hover:border-secondary-fixed hover:bg-primary transition-all">
                <span className="material-symbols-outlined text-[44px] text-secondary-fixed">payments</span>
                <div>
                  <h4 className="font-display font-black text-lg text-white uppercase italic">Aggressive Pricing</h4>
                  <p className="font-body text-sm text-zinc-400">Premium technical servicing without corporate markups.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 p-6 border-4 border-zinc-700 bg-black hover:border-secondary-fixed hover:bg-primary transition-all">
                <span className="material-symbols-outlined text-[44px] text-secondary-fixed">handshake</span>
                <div>
                  <h4 className="font-display font-black text-lg text-white uppercase italic">Genuine OEM Parts</h4>
                  <p className="font-body text-sm text-zinc-400">Strict sourcing guidelines to certify hardware ruggedness.</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setActiveTab('services')}
              className="bg-black text-secondary-fixed px-10 py-5 font-display font-black text-lg border-4 border-secondary-fixed hover:bg-secondary-fixed hover:text-black hover:border-black transition-all uppercase flex items-center gap-4 group"
            >
              DISCOVER OUR SERVICES 
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
