import React, { useState } from 'react';
import shopCounter from '../assets/shop_counter.png';
import shopShowcase2 from '../assets/shop_showcase_2.png';
import shopShowcase from '../assets/shop_showcase.jpg';
import shopCases from '../assets/shop_cases.jpg';

export default function ShopView({ addToCart }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const products = [
    {
      id: 'prod-s24',
      name: 'Flagship Galaxy S24 Ultra',
      price: 124999,
      category: 'mobiles',
      badge: 'NEW',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiKuJECt_7i8G8vXLNlSZ2R071gg-iIVr6xTVPHVFdBe_rd0tJay5Gw8r9T9tZlJdXTrZ4Q3r5H92A4i1NCkef-UEeEHRMDfzITyY4zwRPAKAKgNg-Xhgk7FzVuUpKVFshP5Dz5MlsA6x7ihW0tYCxPt8GW4rquQQ4NXzEowvq-rnpn_J3TAfFNSvd0YklCmMpro27OeKRXYOfrJ7aVp7sVHOLwIOqW_PSXpFivo7TRn_DqENFl7orJ_PnwOzeAAxFT1GtwjCqxTo'
    },
    {
      id: 'prod-ip15',
      name: 'iPhone 15 Pro (Used)',
      price: 65000,
      category: 'mobiles',
      badge: 'CERTIFIED',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_9Nv7JgdIj1yTmtfgSfH27lu5lAIvkY16lPgsKnmlqwfswWEs2G-xTZNuuZTrajtjDWb5nZbJDduN1EsWooVMdHUgkZz7uxaTnzUyh4znsD8TEs2RDCtYFlRnBcJPlezkBP_h7RMK63Q6bASbpKO6s0lqCtcJnWjInLFmfEvJ1dcZXqXoY3PGtkL9Uxh1jtyriKnzQdfDfG2uO7iLwpLql3t7gIn--JrTq9gbZl7iSGSgynSWT-z7lJXFn4IgY7GdwriUvxHeffM'
    },
    {
      id: 'prod-zflip',
      name: 'Galaxy Z Flip 5',
      price: 89999,
      category: 'mobiles',
      badge: 'NEW',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEdx4ygg1hxLuY1RJGKdGgt3f9Txh2zk2Z6sakSnsH7nAU7pUO_jrzfZPDzKlIIdoWlylutk4t37QX3ktEISs054yLstGHXUPeHuCTEoYEMz28qpkIaBL3uJlofK235KYEnS-j61R5FgDNsKnaSSzZqL9uXtZod074pMu6TvTHZzP0RbbaVnBBluF6aht5ie4LonIa-S-Fe8RjfvB1ZrdQ9jYiLS6I_qVPMSINBBml_hPXdv7nNqwEQQYmHEfrqbab5wnm5RrWdb8'
    },
    {
      id: 'prod-audio',
      name: 'Premium High-Fidelity Audio',
      price: 4999,
      category: 'audio',
      badge: 'POPULAR',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZcOj1KxWhAzznR2D7z2HfiGUr5oHeNgCW5C3Q9RMJAYAlFpS1sI0oj9lL_qQ__F8caKfGICIU4UhbazGNp83LQe7C3O5w4GEa7D2Au-ypQg3hY8UM89_mJBBhmlOL8AHOrACnNzsT_bsqCGEQOf70_MCnhY2ai9oFXPM6o9ml9gCXTgyQUH3O8oMHR8PT2z4uJ1G_e0slo1N58CuY_YqYXPo0k4lqdzUpLf1OC9BZf11nkeTKHfU_gwryevAjx-h8GkokZpS_dqA'
    },
    {
      id: 'prod-charger',
      name: 'Super High-Speed Charger',
      price: 1499,
      category: 'chargers',
      badge: 'ESSENTIAL',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs-si4FteTtr3V-2tNXW_y29Qa91j_1WCujL5clhYTwfJITDkmRA-bJ7cmlJOeAGQreATi2OXZL0Dnw7BfjvNS5RWP4fjjLWCNF2blOv3dnncz4pRfFEgQ3L98THh1kmke_dGR3WAsmDGJz-QLRouz-Kowcnj5fpYs1qx4UnphWQ2joFnXgWXKwE3U3-3Sm3BFVpwOeCObjtXsa_XvLOeTZU2zVLzg73S4mAOTLsooR0uhRkhCjCQVXZqIzAKuIkP8hWvkps73YKo'
    },
    {
      id: 'prod-case',
      name: 'Armor Protective Case',
      price: 999,
      category: 'protection',
      badge: 'SHIELD',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYp8J7cF4LsO4Mjaee0mOdv3E6LoJlLLRNNs6BaD3InDpX5azcL9pG1M9CxK2jbttSEZpADsHpmT_ek4ni6PEhWjZRPiyfLjICNladVWWSVwJhOCDObF1qgoATh0z1UZPYwLWOBPUith1ueSTw5bGqu7e3EVlqV6Ltx5ecXihOVyf3DKXjXH8HYebjYBBjhF5Y1jDhtw3cNJA__4fW874zLZEaXLDVuwjeayrYBa5o_ztRO4dek0Y1KlVrb9fEjat-3MeEmzkyKM'
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All Items', icon: 'all_inclusive' },
    { id: 'mobiles', label: 'Mobiles', icon: 'smartphone' },
    { id: 'chargers', label: 'Chargers', icon: 'bolt' },
    { id: 'audio', label: 'Audio', icon: 'headphones' },
    { id: 'protection', label: 'Protection', icon: 'shield' }
  ];

  return (
    <div className="view-enter view-enter-active">
      
      {/* Seasonal Upgrade Hero */}
      <section className="px-margin-desktop py-12 select-none">
        <div className="relative overflow-hidden border-4 border-white bg-primary-container h-[480px] flex items-center group brutal-shadow-neon">
          
          <div className="absolute inset-0 z-0">
            <img 
              alt="Elite flagship smartphones collage" 
              className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700" 
              src={shopShowcase} 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/30 to-transparent" />
          </div>

          <div className="relative z-10 px-margin-desktop max-w-2xl text-left">
            <span className="inline-block bg-secondary-fixed text-black font-display font-black text-xs px-4 py-1 mb-6 uppercase tracking-wider">
              SEASONAL UPGRADE EVENT
            </span>
            <h1 className="font-display font-black text-[56px] text-white leading-none uppercase italic mb-6">
              NEW TECH. <br />
              <span className="text-secondary-fixed">OLD PRECISION.</span>
            </h1>
            <p className="font-body text-zinc-300 text-base sm:text-lg uppercase leading-relaxed font-semibold mb-8 max-w-lg">
              TECHNICAL EXCELLENCE CODED IN EVERY HARDWARE CIRCUIT. SHOP OUR HAND-CURATED SELECTION OF CERTIFIED EQUIPMENT.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('shop-catalog');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-secondary-fixed text-black px-8 py-4 font-display font-black text-sm uppercase hover:bg-white transition-all active:translate-y-1 brutal-shadow border-2 border-black"
            >
              EXPLORE CATALOG
            </button>
          </div>
        </div>
      </section>

      {/* Category Grid Selection */}
      <section className="px-margin-desktop py-12" id="shop-catalog">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 select-none">
          <div>
            <span className="text-secondary-fixed font-label-bold text-xs uppercase tracking-widest block">CATALOG CORE</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white uppercase italic mt-1">Shop by Category</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter select-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`border-4 p-6 flex flex-col items-center gap-4 transition-all uppercase ${
                activeCategory === cat.id
                  ? 'bg-secondary-fixed text-black border-black brutal-shadow-white'
                  : 'bg-zinc-900 text-white border-zinc-800 hover:border-secondary-fixed'
              }`}
            >
              <span className="material-symbols-outlined !text-[44px]">
                {cat.icon}
              </span>
              <span className="font-display font-black text-xs tracking-wider">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Flagships Dynamic Catalog */}
      <section className="bg-zinc-950 py-12 border-y-4 border-secondary-fixed">
        <div className="px-margin-desktop">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filteredProducts.map((prod) => (
              <div 
                key={prod.id} 
                className="bg-black border-4 border-white hover:border-secondary-fixed transition-colors flex flex-col justify-between group overflow-hidden"
              >
                
                {/* Visual Area */}
                <div className="h-64 bg-zinc-900 flex items-center justify-center p-8 relative border-b-4 border-white group-hover:border-secondary-fixed transition-colors">
                  <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-display font-black px-3 py-1 uppercase z-10">
                    {prod.badge}
                  </span>
                  <img 
                    alt={prod.name} 
                    className="h-full object-contain group-hover:scale-105 transition-transform duration-500 max-w-full" 
                    src={prod.image} 
                  />
                </div>

                {/* Details Footer */}
                <div className="p-6 space-y-4 select-none">
                  <h4 className="font-display font-black text-lg uppercase text-white truncate">
                    {prod.name}
                  </h4>
                  <div className="flex justify-between items-center">
                    <span className="bg-secondary-fixed text-black px-4 py-1.5 font-display font-black text-xl italic border-2 border-black">
                      ₹{prod.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-zinc-500 font-display font-black text-xs uppercase">{prod.category}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(prod)}
                    className="w-full py-4 border-4 border-secondary-fixed text-secondary-fixed font-display font-black text-sm uppercase hover:bg-secondary-fixed hover:text-black transition-all active:translate-y-0.5"
                  >
                    ADD TO CART
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories Bento Grid */}
      <section className="px-margin-desktop py-20 select-none">
        <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-12 uppercase italic leading-none">
          ESSENTIAL ACCESSORIES
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-auto md:h-[500px]">
          {/* Big Card */}
          <div className="md:col-span-6 group relative overflow-hidden border-4 border-white bg-primary-container p-10 flex flex-col justify-between brutal-shadow">
            <div className="z-10 text-left">
              <h3 className="font-display font-black text-3xl text-white mb-4 uppercase italic">PREMIUM AUDIO</h3>
              <p className="font-body text-sm font-semibold uppercase text-zinc-300 max-w-xs mb-8">
                HIGH-FIDELITY MICRO CURATION DESIGNED FOR ULTIMATE DIGITAL ACOUSTICS.
              </p>
              <button 
                onClick={() => setActiveCategory('audio')}
                className="bg-secondary-fixed text-black px-6 py-2.5 font-display font-black text-xs inline-flex items-center gap-2 group-hover:gap-4 transition-all uppercase border-2 border-black"
              >
                SHOP AUDIO <span className="material-symbols-outlined !text-sm">arrow_forward</span>
              </button>
            </div>
            <img 
              alt="Premium noise cancelling audio headset" 
              className="absolute -bottom-10 -right-10 w-2/3 object-contain group-hover:scale-110 transition-transform duration-500 opacity-60" 
              src={shopShowcase2} 
            />
          </div>

          {/* Charger Small Card */}
          <div className="md:col-span-6 bg-zinc-900 border-4 border-white relative overflow-hidden p-8 flex items-center brutal-shadow">
            <div className="z-10 w-1/2 text-left">
              <h3 className="font-display font-black text-xl text-white mb-4 uppercase italic">SUPER CHARGERS</h3>
              <button 
                onClick={() => setActiveCategory('chargers')}
                className="text-secondary-fixed font-display font-black uppercase text-xs border-b-2 border-secondary-fixed pb-0.5"
              >
                VIEW CHARGERS
              </button>
            </div>
            <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden border-l-4 border-white bg-zinc-950 flex items-center justify-center p-4">
              <img 
                alt="High speed multi USB charger" 
                className="max-h-[80%] object-contain group-hover:scale-110 transition-transform duration-500 opacity-70" 
                src={shopCases} 
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
