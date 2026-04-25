import React from 'react';
import { useCart } from '../../context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "tween", duration: 0.4, ease: "circOut" }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0A0A0A] border-l border-white/10 z-[70] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <h2 className="text-xl font-anton uppercase tracking-widest text-white">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-white/60 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cartItems.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <p className="text-white/40 font-inter mb-4">Your cart is currently empty.</p>
                  <button onClick={() => setIsCartOpen(false)} className="border border-white text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img src={item.img} alt={item.name} className="w-20 h-24 object-cover rounded-sm bg-white/5 border border-white/5" />
                    <div className="flex-1">
                      <p className="text-[10px] text-white/50 font-inter uppercase tracking-widest mb-1">{item.category}</p>
                      <h4 className="text-white font-inter text-sm font-medium leading-tight mb-2">{item.name}</h4>
                      <p className="text-white font-inter text-sm">{item.price} DZD</p>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <button onClick={() => removeFromCart(item.id)} className="text-white/40 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                      <div className="flex items-center gap-3 bg-white/5 px-2 py-1 rounded-sm border border-white/10">
                        <button onClick={() => updateQuantity(item.id, -1)} className="text-white/60 hover:text-white"><Minus size={14} /></button>
                        <span className="text-white text-xs w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="text-white/60 hover:text-white"><Plus size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0A0A0A]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-white/60 font-inter text-sm uppercase tracking-widest">Subtotal</span>
                  <span className="text-white font-inter text-lg font-medium">{totalPrice.toLocaleString()} DZD</span>
                </div>
                <button 
                  onClick={handleCheckoutClick}
                  className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 hover:bg-gray-200 transition-colors"
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
