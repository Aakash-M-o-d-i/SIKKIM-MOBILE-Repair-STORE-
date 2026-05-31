import React, { useState } from 'react';
import shopShowcase1 from '../assets/shop_showcase_1.png';
import shopShowcase2 from '../assets/shop_showcase_2.png';
import workshopBench from '../assets/workshop_bench.png';
import accessoriesRack from '../assets/accessories_rack.png';
import shopCounter from '../assets/shop_counter.png';
import frontGate from '../assets/front_gate.png';

// Real Sikkim Mobile Store Photos
import vishalKumar from '../assets/vishal_kumar.jpg';
import shopCases from '../assets/shop_cases.jpg';
import shopShowcase from '../assets/shop_showcase.jpg';
import shopShelvesPoco from '../assets/shop_shelves_poco.jpg';
import shopShelvesRedmi from '../assets/shop_shelves_redmi.jpg';

export default function GalleryView({ setIsBookingOpen }) {
  const [filter, setFilter] = useState('all');

  const galleryItems = [
    {
      id: 'gal-1',
      category: 'interior',
      span: 'md:col-span-8',
      image: frontGate,
      badge: 'WELCOME',
      title: 'STOREFRONT',
      subtitle: 'ENTRANCE',
      icon: 'store'
    },
    {
      id: 'gal-2',
      category: 'interior',
      span: 'md:col-span-4',
      image: shopShowcase,
      badge: 'ENVIRONMENT',
      title: 'REAL SHOWCASE',
      subtitle: 'CABINET',
      icon: 'architecture'
    },
    {
      id: 'gal-3',
      category: 'products',
      span: 'md:col-span-4',
      image: shopShelvesPoco,
      badge: 'TECH',
      title: 'FLAGSHIP',
      subtitle: 'STOCK DISPLAY',
      icon: 'shopping_cart'
    },
    {
      id: 'gal-4',
      category: 'process',
      span: 'md:col-span-4',
      image: workshopBench,
      badge: 'DIAGNOSTICS',
      title: 'ADVANCED',
      subtitle: 'TESTING',
      icon: 'monitoring'
    },
    {
      id: 'gal-5',
      category: 'interior',
      span: 'md:col-span-4',
      image: shopCases,
      badge: 'FACILITY',
      title: 'ACCESSORIES',
      subtitle: 'SHOWROOM',
      icon: 'verified'
    },
    {
      id: 'gal-6',
      category: 'products',
      span: 'md:col-span-6',
      image: shopShelvesRedmi,
      badge: 'RETAIL',
      title: 'SMARTPHONE',
      subtitle: 'INVENTORY',
      icon: 'smartphone'
    },
    {
      id: 'gal-7',
      category: 'process',
      span: 'md:col-span-6',
      image: vishalKumar,
      badge: 'LEADERSHIP',
      title: 'CHIEF ENGINEER',
      subtitle: 'VISHAL KUMAR',
      icon: 'engineering'
    }
  ];

  const filterButtons = [
    { id: 'all', label: 'All Projects' },
    { id: 'interior', label: 'Shop Interior' },
    { id: 'process', label: 'Repair Process' },
    { id: 'products', label: 'Latest Tech' }
  ];

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="view-enter view-enter-active">
      
      {/* Gallery Header */}
      <section className="relative py-20 border-b border-zinc-800 bg-black select-none">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end text-left">
            <div>
              <span className="font-display font-black text-secondary-fixed mb-4 inline-block uppercase tracking-widest text-xs">
                VISUAL EXCELLENCE
              </span>
              <h1 className="font-display font-black text-[56px] leading-none uppercase text-white">
                GALLERY <br />
                <span className="text-outline-neon">OF WORK</span>
              </h1>
            </div>
            <div className="pb-4">
              <p className="font-body text-zinc-400 text-sm sm:text-base md:text-body-lg max-w-xl uppercase leading-relaxed font-semibold">
                A SHOWCASE OF SURGICAL PRECISION ENGINEERING AND MASTERFUL TECH DIAGNOSES. EXPLORE OUR CLEAN-ROOM FACILITIES AND HIGH-PERFORMANCE RESTORATION WORKBENCHES.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Filters */}
      <section className="py-8 bg-zinc-950 border-b-4 border-secondary-fixed select-none">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex flex-wrap items-center gap-4">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-6 sm:px-10 py-4 font-display font-black text-xs sm:text-label-bold uppercase transition-all border-2 ${
                  filter === btn.id
                    ? 'bg-secondary-fixed text-black border-black brutal-shadow-white'
                    : 'text-white border-zinc-700 hover:bg-secondary-fixed hover:text-black hover:border-black'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Layout Gallery Grid */}
      <section className="py-20 bg-background px-margin-mobile md:px-margin-desktop">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                className={`${item.span} group relative border-4 border-zinc-800 hover:border-secondary-fixed overflow-hidden bg-zinc-900 brutal-shadow duration-500 cursor-pointer`}
              >
                {/* Image */}
                <img 
                  alt={item.title} 
                  className="w-full h-[450px] object-cover transition-all duration-700" 
                  src={item.image} 
                />

                {/* Static Text overlay */}
                <div className="absolute bottom-0 left-0 p-8 z-10 transition-transform duration-300 group-hover:translate-x-3 select-none text-left">
                  <span className="bg-secondary-fixed text-black px-3 py-1 font-display font-black text-[10px] mb-3 inline-block">
                    {item.badge}
                  </span>
                  <h3 className="font-display font-black text-3xl text-white leading-tight uppercase">
                    {item.title}<br />
                    <span className="text-outline">{item.subtitle}</span>
                  </h3>
                </div>

                {/* Custom Hover overlay */}
                <div className="absolute inset-0 bg-secondary-fixed/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-8 z-20 select-none">
                  <div className="text-center text-black">
                    <span className="material-symbols-outlined text-6xl mb-4 text-black">
                      {item.icon}
                    </span>
                    <p className="font-display font-black text-lg uppercase tracking-widest text-black">
                      EXPLORE DETAILS
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-CTA */}
      <section className="py-20 bg-secondary-fixed select-none border-t-4 border-black">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-left">
            <h2 className="font-display font-black text-4xl sm:text-5xl text-black leading-none uppercase mb-4">
              READY FOR A PERFECT FIX?
            </h2>
            <p className="font-body text-zinc-900 text-sm sm:text-base font-bold uppercase">
              JOIN THOUSANDS OF SATISFIED CUSTOMERS WHO VALUE EXPERT REPAIRS AND GENUINE HIGH-PERFORMANCE REPLACEMENT HARDWARE.
            </p>
          </div>
          <button 
            onClick={() => setIsBookingOpen(true)}
            className="bg-black text-white px-10 py-5 font-display font-black uppercase text-sm border-2 border-black hover:bg-white hover:text-black transition-all brutal-shadow active:translate-y-1"
          >
            BOOK REPAIR RESERVATION
          </button>
        </div>
      </section>

    </div>
  );
}
