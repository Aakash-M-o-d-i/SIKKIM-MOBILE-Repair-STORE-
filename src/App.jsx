import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FAB from './components/FAB';
import CartDrawer from './components/CartDrawer';
import BookingModal from './components/BookingModal';

// Views
import HomeView from './views/HomeView';
import ServicesView from './views/ServicesView';
import ShopView from './views/ShopView';
import GalleryView from './views/GalleryView';
import AboutView from './views/AboutView';
import ContactView from './views/ContactView';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [transitionKey, setTransitionKey] = useState('home');

  // React theme state management (Dark theme as default)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Trigger smooth enter transitions on page switch
  useEffect(() => {
    setTransitionKey(activeTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Shopping Cart handlers
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    // Automatically open drawer on item add to give direct interactive feedback
    setIsCartOpen(true);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Render active view component
  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView setActiveTab={setActiveTab} setIsBookingOpen={setIsBookingOpen} />;
      case 'services':
        return <ServicesView setIsBookingOpen={setIsBookingOpen} />;
      case 'shop':
        return <ShopView addToCart={addToCart} />;
      case 'gallery':
        return <GalleryView setIsBookingOpen={setIsBookingOpen} />;
      case 'about':
        return <AboutView setIsBookingOpen={setIsBookingOpen} />;
      case 'contact':
        return <ContactView theme={theme} />;
      default:
        return <HomeView setActiveTab={setActiveTab} setIsBookingOpen={setIsBookingOpen} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartItems={cartItems} 
        setIsCartOpen={setIsCartOpen}
        setIsBookingOpen={setIsBookingOpen}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Area with instant transitions */}
      <main className="flex-grow pt-[80px]">
        <div key={transitionKey} className="view-enter view-enter-active">
          {renderActiveView()}
        </div>
      </main>

      {/* Global Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Persistent Chat Agent FAB */}
      <FAB />

      {/* Cart Slider Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
      />

      {/* Diagnostic Estimator Booking Modal */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
