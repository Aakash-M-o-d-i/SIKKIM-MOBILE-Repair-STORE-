import React, { useState } from 'react';

export default function Navbar({ activeTab, setActiveTab, cartItems, setIsCartOpen, setIsBookingOpen, theme, toggleTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'shop', label: 'Shop' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ];

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0F0F0F] border-b-4 border-secondary-fixed flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 select-none">
      {/* Brand Logo */}
      <div 
        onClick={() => setActiveTab('home')}
        className="font-display text-[20px] sm:text-[28px] md:text-[32px] text-secondary-fixed tracking-tighter font-black cursor-pointer uppercase transition-transform active:scale-95"
      >
        SIKKIM MOBILE STORE
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center space-x-8 font-label-bold text-label-bold uppercase text-[13px]">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => {
              setActiveTab(link.id);
              setIsMobileMenuOpen(false);
            }}
            className={`transition-all duration-150 uppercase tracking-wider py-1 px-2 ${
              activeTab === link.id
                ? 'text-secondary-fixed border-b-2 border-secondary-fixed font-bold'
                : 'text-white hover:bg-secondary-fixed hover:text-black'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* Action Items */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Theme Toggler Switch Button */}
        <button
          onClick={toggleTheme}
          className="text-secondary-fixed hover:bg-secondary-fixed hover:text-black p-2 transition-colors active:translate-y-0.5 flex items-center justify-center"
          aria-label="Toggle Light/Dark Theme"
        >
          <span className="material-symbols-outlined !text-3xl">
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* Shopping Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative text-secondary-fixed hover:bg-secondary-fixed hover:text-black p-2 transition-colors active:translate-y-0.5"
          aria-label="Open Shopping Cart"
        >
          <span className="material-symbols-outlined !text-3xl">shopping_cart</span>
          {totalCartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-white text-black border-2 border-black font-black text-[11px] w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
              {totalCartCount}
            </span>
          )}
        </button>

        {/* Repair Trigger Button */}
        <button
          onClick={() => setIsBookingOpen(true)}
          className="bg-secondary-fixed text-black border-2 border-black px-4 sm:px-6 py-2 font-label-bold text-[12px] sm:text-label-bold uppercase font-black hover:bg-white transition-all active:translate-y-1 brutal-shadow-white hidden sm:block"
        >
          BOOK REPAIR
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-white hover:text-secondary-fixed p-2 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <span className="material-symbols-outlined !text-3xl">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-b-4 border-secondary-fixed flex flex-col items-center py-6 gap-4 z-40 lg:hidden view-enter view-enter-active">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-3/4 py-3 text-center font-display font-black text-lg uppercase border-2 transition-all ${
                activeTab === link.id
                  ? 'bg-secondary-fixed text-black border-black'
                  : 'text-white border-zinc-800 hover:border-secondary-fixed'
              }`}
            >
              {link.label}
            </button>
          ))}
          {/* Mobile Dedicated Booking Button */}
          <button
            onClick={() => {
              setIsBookingOpen(true);
              setIsMobileMenuOpen(false);
            }}
            className="w-3/4 py-4 bg-secondary-fixed text-black border-2 border-black font-display font-black text-lg uppercase brutal-shadow-white mt-2 active:translate-y-1"
          >
            BOOK REPAIR
          </button>
          {/* Mobile Dedicated Theme Toggle Button */}
          <button
            onClick={() => {
              toggleTheme();
              setIsMobileMenuOpen(false);
            }}
            className="w-3/4 py-4 bg-zinc-900 border-2 border-white text-white font-display font-black text-lg uppercase brutal-shadow-white mt-2 flex items-center justify-center gap-2 active:translate-y-1"
          >
            <span className="material-symbols-outlined !text-2xl">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
            {theme === 'dark' ? 'LIGHT THEME' : 'DARK THEME'}
          </button>
        </div>
      )}
    </header>
  );
}
