import React from 'react';
import Marquee from '../components/Marquee';
import shopShowcase2 from '../assets/shop_showcase_2.png';

export default function ServicesView({ setIsBookingOpen }) {
  const serviceList = [
    {
      id: 'screen',
      icon: 'smartphone',
      title: 'Screen Replacement',
      desc: 'Shattered displays restored to factory perfection using original OEM display assemblies in under 60 minutes.'
    },
    {
      id: 'battery',
      icon: 'battery_charging_full',
      title: 'Battery Replacement',
      desc: 'Renew your device\'s operational lifespan with premium certified high-capacity lithium power units.'
    },
    {
      id: 'software',
      icon: 'terminal',
      title: 'Software & OS Fixing',
      desc: 'Device loops, system crashes, boot loops, malware cleans, and high-level data recovery operations.'
    },
    {
      id: 'port',
      icon: 'usb',
      title: 'Charging Port Repair',
      desc: 'High-magnification board microsoldering and USB-C connector replacements to restore power deliveries.'
    },
    {
      id: 'water',
      icon: 'water_drop',
      title: 'Water Damage Salvage',
      desc: 'Advanced chemical ultrasonic cleaning and circuit diagnostics to rescue liquid-exposed hardware.'
    },
    {
      id: 'camera',
      icon: 'photo_camera',
      title: 'Camera & Lens Repair',
      desc: 'Replacing scratched sapphire lenses or failing focal sensors to restore crystal clear imaging.'
    }
  ];

  return (
    <div className="view-enter view-enter-active">
      
      {/* Services Hero Header */}
      <section className="relative min-h-[500px] flex items-center bg-[#0000FF] overflow-hidden select-none border-b-4 border-black">
        <div className="absolute inset-0">
          <img 
            className="w-full h-full object-cover opacity-35" 
            alt="Hardware diagnostic workbench" 
            src={shopShowcase2} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/30 to-transparent" />
        </div>
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop w-full max-w-7xl mx-auto py-16">
          <div className="flex flex-col gap-6">
            <span className="text-secondary-fixed uppercase tracking-widest font-display font-black text-lg">SYSTEM OVERHAUL</span>
            <h1 className="text-white font-display text-[56px] sm:text-[72px] md:text-display-2xl font-black uppercase italic leading-[0.9]">
              PROFESSIONAL<br />
              <span className="text-outline-neon">REPAIR</span><br />
              SERVICES
            </h1>
            <p className="text-white font-body text-body-lg max-w-xl opacity-90 leading-relaxed uppercase">
              HIGH-VOLTAGE TECHNICAL SOLUTIONS FOR ELITE ELECTRONIC HARDWARE. WE DO NOT JUST PATCH AND FIX; WE RE-ENGINEER AND OPTIMIZE.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="bg-secondary-fixed text-black border-2 border-black px-8 py-4 font-display font-black text-sm uppercase hover:bg-white transition-all active:translate-y-1 brutal-shadow"
              >
                BOOK DIAGNOSES NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee ticker */}
      <Marquee textItems={["Fast Turnaround", "Genuine OEM Parts", "Expert Engineers", "90-Day Parts Warranty"]} />

      {/* Core Services Grid */}
      <section className="bg-background py-20 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="font-display font-black text-5xl sm:text-[72px] uppercase leading-none text-white italic">
              OUR CORE<br />
              <span className="text-secondary-fixed">SERVICES</span>
            </h2>
            <div className="max-w-md text-zinc-400 font-body font-semibold uppercase text-sm border-l-4 border-secondary-fixed pl-6 leading-relaxed">
              COMPREHENSIVE EXPERT DIAGNOSTICS AND HIGH-PRECISION COMPONENT-LEVEL RESTORATION FOR ALL MODERN ELECTRONICS AND MOBILE DEVICES.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t-4 border-l-4 border-secondary-fixed">
            {serviceList.map((service) => (
              <div 
                key={service.id}
                className="group bg-zinc-900/60 p-10 border-r-4 border-b-4 border-secondary-fixed hover:bg-primary transition-all duration-300 select-none flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 bg-secondary-fixed text-black flex items-center justify-center mb-8 group-hover:bg-white transition-colors border-2 border-black">
                    <span className="material-symbols-outlined !text-4xl text-black">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl uppercase mb-4 text-white leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-zinc-400 font-body text-sm font-semibold uppercase group-hover:text-white/80 leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>
                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="flex items-center gap-2 text-secondary-fixed font-display font-black uppercase text-sm group-hover:text-white active:translate-x-1 transition-transform self-start"
                >
                  Book Service <span className="material-symbols-outlined !text-xl">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* High Impact Bento Section */}
      <section className="bg-black py-20 px-margin-mobile md:px-margin-desktop overflow-hidden border-t-8 border-[#0000FF]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Lead Block */}
            <div className="md:col-span-2 bg-[#0000FF] p-12 border-b-8 border-secondary-fixed">
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase mb-6 italic leading-none text-white">
                WHY ELITE CHOOSE US
              </h2>
              <p className="text-white font-body font-semibold uppercase text-sm leading-relaxed mb-8">
                WE COMBINE CERTIFIED ENGINEERING EXPERTISE WITH PREMIUM GENUINE COMPONENTS TO DELIVER UNMATCHED HARDWARE RELIABILITY IN EVERY CIRCUIT.
              </p>
              <div className="flex items-center gap-4">
                <span className="bg-black text-secondary-fixed px-4 py-2 font-display font-black uppercase text-xs border-2 border-white">
                  10K+ DEVICES SALVAGED
                </span>
              </div>
            </div>

            {/* Feature 1 */}
            <div className="bg-zinc-900 p-8 border-4 border-white flex flex-col justify-between select-none">
              <span className="material-symbols-outlined text-secondary-fixed !text-[48px]">bolt</span>
              <div>
                <h4 className="font-display font-black text-xl uppercase mb-2 text-white">60 MIN SWAP</h4>
                <p className="text-zinc-500 font-body font-semibold uppercase text-xs leading-relaxed">
                  Most standard repairs completed within an hour at our terminal space.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-zinc-900 p-8 border-4 border-white flex flex-col justify-between select-none">
              <span className="material-symbols-outlined text-secondary-fixed !text-[48px]">workspace_premium</span>
              <div>
                <h4 className="font-display font-black text-xl uppercase mb-2 text-white">FULL GUARANTEE</h4>
                <p className="text-zinc-500 font-body font-semibold uppercase text-xs leading-relaxed">
                  90-day comprehensive parts warranty securing your post-repair stability.
                </p>
              </div>
            </div>

            {/* Banner Link */}
            <div className="md:col-span-4 bg-zinc-950 border-4 border-secondary-fixed p-10 flex flex-col md:flex-row items-center justify-between gap-8 brutal-shadow">
              <div className="max-w-2xl">
                <h3 className="font-display font-black text-3xl uppercase text-white leading-none mb-2">
                  NEED AN INSTANT ESTIMATE?
                </h3>
                <p className="text-zinc-400 font-body font-semibold uppercase text-xs tracking-wider">
                  Select your device, brand, and problem to secure a certified calculation in seconds.
                </p>
              </div>
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="bg-secondary-fixed text-black px-8 py-4 font-display font-black uppercase text-sm border-2 border-black hover:bg-white active:translate-y-1 transition-all"
              >
                GET QUOTE NOW
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
