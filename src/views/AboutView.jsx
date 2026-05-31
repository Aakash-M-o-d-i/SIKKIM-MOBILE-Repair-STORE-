import React from 'react';
import workshopBench from '../assets/workshop_bench.png';
import accessoriesRack from '../assets/accessories_rack.png';
import vishalKumar from '../assets/vishal_kumar.jpg';
import aakashModi from '../assets/aakash_modi.jpg';

export default function AboutView({ setIsBookingOpen }) {
  const technicians = [
    {
      name: 'Vishal Kumar',
      role: 'CHIEF ENGINEER & OWNER',
      border: 'border-white',
      bg: 'bg-primary',
      image: vishalKumar
    },
    {
      name: 'Aakash Modi',
      role: 'WEB DEVELOPER & AI ENGINEER',
      border: 'border-secondary-fixed',
      bg: 'bg-black',
      image: aakashModi,
      portfolio: 'https://aakashmodi.tech'
    }
  ];

  return (
    <div className="view-enter view-enter-active">
      
      {/* About Legacy Hero */}
      <section className="bg-primary text-white py-20 px-margin-mobile md:px-margin-desktop flex flex-col lg:flex-row items-center gap-gutter relative overflow-hidden border-b-4 border-black">
        <div className="w-full lg:w-3/5 z-10 text-left">
          <span className="bg-secondary-fixed text-black font-display font-black px-4 py-1.5 mb-8 inline-block transform -skew-x-12 text-xs">
            OUR LEGACY
          </span>
          <h1 className="font-display font-black text-5xl sm:text-[72px] md:text-display-2xl uppercase mb-8 leading-[0.9] text-white">
            REDEFINING <br />
            <span className="text-secondary-fixed">TECH</span> <br />
            RELIABILITY.
          </h1>
          <p className="font-body text-body-lg max-w-xl mb-12 opacity-95 leading-relaxed uppercase">
            SINCE 2012, SIKKIM MOBILE STORE HAS STOOD AT THE CRITICAL INTERSECTION OF SURGICAL HARDWARE PRECISION AND ELITE CIRCULAR TECHNICAL SERVICES. WE SALVAGE YOUR CONNECTION.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="p-8 border-4 border-white bg-white/10 backdrop-blur-sm flex-1">
              <h3 className="font-display font-black text-2xl uppercase mb-4 text-secondary-fixed italic">MISSION</h3>
              <p className="font-body text-xs font-semibold uppercase leading-relaxed text-zinc-300">
                Pinpoint diagnostics and top-tier circular maintenance using 100% authentic manufacturers certified components.
              </p>
            </div>
            <div className="p-8 border-4 border-secondary-fixed bg-black/20 flex-1">
              <h3 className="font-display font-black text-2xl uppercase mb-4 text-white italic">VISION</h3>
              <p className="font-body text-xs font-semibold uppercase leading-relaxed text-zinc-300">
                Setting the premium golden standard for hardware durability, electronic upgrades, and sustainable retail across Sikkim.
              </p>
            </div>
          </div>
        </div>

        {/* Hero image card */}
        <div className="w-full lg:w-2/5 relative mt-12 lg:mt-0 select-none">
          <div className="border-4 border-secondary-fixed p-4 bg-black brutal-shadow max-w-md mx-auto">
            <img 
              alt="Hardware repair operations room and microscopes" 
              className="w-full h-[500px] object-cover transition-all duration-700" 
              src={workshopBench} 
            />
          </div>
          <div className="absolute -top-8 -right-8 w-28 h-28 border-4 border-secondary-fixed rounded-full hidden xl:block animate-pulse" />
        </div>
      </section>

      {/* Precision Core Cards */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-zinc-950">
        <div className="text-center mb-20 select-none">
          <span className="text-secondary-fixed font-label-bold text-xs uppercase tracking-widest block mb-2">OPERATIONAL EDGE</span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase mb-4 text-white">Precision Engineering</h2>
          <div className="w-32 h-1.5 bg-secondary-fixed mx-auto" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          <div className="border-4 border-zinc-700 p-10 hover:bg-primary hover:border-white hover:text-white transition-all group select-none">
            <span className="material-symbols-outlined text-5xl mb-8 text-secondary-fixed group-hover:text-white">magnification_small</span>
            <h4 className="font-display font-black text-2xl uppercase mb-6 text-white">Advanced Diagnostics</h4>
            <p className="font-body text-zinc-400 text-sm font-semibold uppercase group-hover:text-zinc-200 leading-relaxed mb-8">
              Utilizing high-frequency oscilloscopes and thermal imaging cameras to pinpoint circuit failure spots at micro levels.
            </p>
            <div className="w-full h-1 bg-zinc-700 group-hover:bg-secondary-fixed" />
          </div>

          <div className="border-4 border-black p-10 bg-secondary-fixed text-black select-none brutal-shadow">
            <span className="material-symbols-outlined text-5xl mb-8 text-black">verified</span>
            <h4 className="font-display font-black text-2xl uppercase mb-6 text-black">Certified OEM Parts</h4>
            <p className="font-body text-black text-sm font-black uppercase leading-relaxed mb-8">
              Securing supply channels directly with global manufacturers to verify all screen and battery swaps are 100% authentic.
            </p>
            <div className="w-full h-1 bg-black" />
          </div>

          <div className="border-4 border-zinc-700 p-10 hover:bg-primary hover:border-white hover:text-white transition-all group select-none">
            <span className="material-symbols-outlined text-5xl mb-8 text-secondary-fixed group-hover:text-white">precision_manufacturing</span>
            <h4 className="font-display font-black text-2xl uppercase mb-6 text-white">Laser Alignments</h4>
            <p className="font-body text-zinc-400 text-sm font-semibold uppercase group-hover:text-zinc-200 leading-relaxed mb-8">
              Using highly customized precision laser systems to clean back-glass bounds and realign device structural frames.
            </p>
            <div className="w-full h-1 bg-zinc-700 group-hover:bg-secondary-fixed" />
          </div>
        </div>
      </section>

      {/* Technicians Profiling */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-black">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8 select-none">
            <div className="text-left">
              <span className="text-secondary-fixed font-label-bold text-xs uppercase tracking-[0.2em] block mb-2">THE ALPHA CREW</span>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase leading-none text-white italic">Master Technicians</h2>
            </div>
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="bg-secondary-fixed text-black px-8 py-4 font-display font-black uppercase text-xs border-2 border-black hover:bg-white transition-colors"
            >
              BOOK TECHNICAL CONSULTATION
            </button>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-12 sm:gap-16 select-none w-full">
            {technicians.map((tech, idx) => (
              <div key={idx} className="group relative w-full max-w-xs sm:max-w-sm text-center flex flex-col items-center">
                <div className={`border-4 ${tech.border} mb-6 overflow-hidden brutal-shadow animate-float-brutal transition-all duration-300 w-full`}>
                  <img 
                    alt={tech.name} 
                    className="w-full aspect-[3/4] object-cover transition-all duration-500" 
                    src={tech.image} 
                  />
                </div>
                <h4 className="font-display font-black text-2xl uppercase text-secondary-fixed">
                  {tech.name}
                </h4>
                <span className="font-display font-black text-[10px] text-zinc-500 tracking-widest block mt-2">
                  {tech.role}
                </span>
                {tech.portfolio && (
                  <a 
                    href={tech.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 bg-secondary-fixed text-black border-2 border-black px-5 py-2 font-display font-black text-xs uppercase hover:bg-white hover:text-black transition-all brutal-shadow active:translate-y-0.5"
                  >
                    View Portfolio
                    <span className="material-symbols-outlined !text-sm">arrow_outward</span>
                  </a>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
