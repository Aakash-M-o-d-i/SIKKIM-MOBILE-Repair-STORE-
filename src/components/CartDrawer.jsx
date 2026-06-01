import React from 'react';

export default function CartDrawer({ isOpen, onClose, cartItems, updateQuantity, removeItem }) {
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-[#131313] border-l-4 border-secondary-fixed flex flex-col brutal-shadow z-10 transition-transform duration-300 translate-x-0">
        {/* Drawer Header */}
        <div className="p-6 border-b-4 border-secondary-fixed bg-black flex justify-between items-center">
          <h2 className="font-display font-black text-2xl text-secondary-fixed uppercase tracking-wider italic">
            YOUR CART
          </h2>
          <button 
            onClick={onClose}
            className="text-white hover:text-secondary-fixed p-2 transition-colors"
          >
            <span className="material-symbols-outlined !text-3xl">close</span>
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 hide-scrollbar">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <span className="material-symbols-outlined text-[64px] text-zinc-600 mb-4">shopping_cart</span>
              <p className="font-display font-bold uppercase text-lg text-zinc-500">Cart is empty</p>
              <button 
                onClick={onClose}
                className="mt-6 border-2 border-secondary-fixed text-secondary-fixed px-6 py-2 uppercase font-black text-[12px] hover:bg-secondary-fixed hover:text-black transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div 
                key={item.id}
                className="border-4 border-white p-4 bg-black flex gap-4 relative group hover:border-secondary-fixed transition-colors"
              >
                {/* Product Thumbnail */}
                <div className="w-20 h-20 bg-zinc-900 border-2 border-white flex items-center justify-center p-2">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-display font-black text-sm uppercase text-white truncate max-w-[200px]">
                      {item.name}
                    </h4>
                    <span className="text-[12px] text-zinc-500 uppercase">{item.category}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-secondary-fixed font-black text-lg italic">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center border-2 border-white">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 text-white hover:bg-secondary-fixed hover:text-black transition-colors"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 font-black text-sm border-x-2 border-white text-white bg-zinc-900">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 text-white hover:bg-secondary-fixed hover:text-black transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Delete Button */}
                <button 
                  onClick={() => removeItem(item.id)}
                  className="absolute top-2 right-2 text-zinc-500 hover:text-red-500 p-1 transition-colors"
                  aria-label="Remove item"
                >
                  <span className="material-symbols-outlined !text-xl">delete</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Billing Detail */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t-4 border-secondary-fixed bg-black space-y-4">
            <div className="flex justify-between items-center text-white">
              <span className="font-display font-bold uppercase tracking-wider">Subtotal</span>
              <span className="font-display font-black text-3xl text-secondary-fixed italic">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-[12px] text-zinc-500 uppercase">Shipping and taxes calculated at checkout.</p>
            <button 
              onClick={() => alert("Checkout complete! Thank you for choosing SIKKIM MOBILE STORE.")}
              className="w-full bg-secondary-fixed text-black border-2 border-black py-4 font-display font-black text-lg uppercase hover:bg-white transition-all active:translate-y-1 brutal-shadow-white"
            >
              PROCEED TO SECURE CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
