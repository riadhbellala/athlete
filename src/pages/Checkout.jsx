import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const WILAYAS = [
  "1 - Adrar", "2 - Chlef", "3 - Laghouat", "4 - Oum El Bouaghi", "5 - Batna",
  "6 - Béjaïa", "7 - Biskra", "8 - Béchar", "9 - Blida", "10 - Bouira",
  "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
  "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
  "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
  "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès",
  "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
  "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
  "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa"
];

const Checkout = () => {
  const { cartItems, totalPrice, totalItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    wilaya: '16 - Alger',
    address: '',
    size: '',
    paymentMethod: 'cash'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order placement
    alert(`Order Placed Successfully!\n\nName: ${formData.fullName}\nTotal: ${finalTotal.toLocaleString()} DZD\nMethod: ${formData.paymentMethod === 'cash' ? 'Cash on Delivery' : 'BaridiMob'}`);
    // Ideally clear cart here
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-40 pb-24 px-6 text-center flex flex-col items-center">
        <h1 className="text-4xl font-anton uppercase tracking-widest text-white mb-6">Your Cart is Empty</h1>
        <Link to="/shop" className="bg-white text-black font-bold uppercase tracking-widest px-8 py-4 hover:bg-gray-200 transition-colors">
          Return to Shop
        </Link>
      </div>
    );
  }

  // Example dynamic shipping cost logic based on Algerian states
  const shippingCost = formData.wilaya.startsWith('16') ? 400 : 800; 
  const finalTotal = totalPrice + shippingCost;

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-4xl md:text-5xl font-anton uppercase tracking-widest text-white mb-12 border-b border-white/10 pb-6">Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Left Form */}
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            
            {/* Contact Info */}
            <section>
              <h2 className="text-xl font-inter font-medium text-white mb-6 uppercase tracking-widest">Contact Information</h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-white/60 text-xs uppercase tracking-widest mb-2 block">Full Name</label>
                  <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-[#0A0A0A] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="e.g. Riyad Mahrez" />
                </div>
                <div>
                  <label className="text-white/60 text-xs uppercase tracking-widest mb-2 block">Phone Number</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-[#0A0A0A] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="05XX XX XX XX" />
                </div>
              </div>
            </section>

            {/* Shipping Info */}
            <section>
              <h2 className="text-xl font-inter font-medium text-white mb-6 uppercase tracking-widest">Shipping Address</h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-white/60 text-xs uppercase tracking-widest mb-2 block">Wilaya</label>
                  <select name="wilaya" value={formData.wilaya} onChange={handleChange} className="w-full bg-[#0A0A0A] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white transition-colors">
                    {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-white/60 text-xs uppercase tracking-widest mb-2 block">Full Address / Commune</label>
                  <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full bg-[#0A0A0A] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="Street, Building, Apt" />
                </div>
              </div>
            </section>

            {/* Order Notes */}
            <section>
              <h2 className="text-xl font-inter font-medium text-white mb-6 uppercase tracking-widest">Order Details</h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-white/60 text-xs uppercase tracking-widest mb-2 block">Size (Clothing / Footwear)</label>
                  <input type="text" name="size" value={formData.size} onChange={handleChange} className="w-full bg-[#0A0A0A] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white transition-colors" placeholder="e.g. M, L, 42, 43 (if applicable)" />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className="text-xl font-inter font-medium text-white mb-6 uppercase tracking-widest">Payment Method</h2>
              <div className="grid grid-cols-2 gap-4">
                <label className={`border px-4 py-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 ${formData.paymentMethod === 'cash' ? 'border-white bg-white/5 shadow-[0_0_15px_rgba(255,255,255,0.1)]' : 'border-white/10 opacity-60 hover:opacity-100'}`}>
                  <input type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === 'cash'} onChange={handleChange} className="hidden" />
                  <span className="font-bold uppercase tracking-widest text-sm text-center">Cash on Delivery</span>
                  <span className="text-[10px] text-white/50 text-center">Pay when you receive it</span>
                </label>
                <label className={`border px-4 py-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 ${formData.paymentMethod === 'baridimob' ? 'border-[#F7B500] bg-[#F7B500]/5 shadow-[0_0_15px_rgba(247,181,0,0.1)]' : 'border-white/10 opacity-60 hover:opacity-100'}`}>
                  <input type="radio" name="paymentMethod" value="baridimob" checked={formData.paymentMethod === 'baridimob'} onChange={handleChange} className="hidden" />
                  <span className="font-bold uppercase tracking-widest text-sm text-center text-[#F7B500]">BaridiMob</span>
                  <span className="text-[10px] text-white/50 text-center">Pay securely via app</span>
                </label>
              </div>
            </section>

            <button type="submit" className="w-full bg-white text-black font-bold uppercase tracking-widest py-5 mt-4 hover:bg-gray-200 transition-colors">
              Place Order - {finalTotal.toLocaleString()} DZD
            </button>
          </form>
        </div>

        {/* Right Summary */}
        <div className="w-full lg:w-[400px] shrink-0">
          <div className="bg-[#0A0A0A] border border-white/10 p-6 lg:sticky lg:top-32">
            <h2 className="text-xl font-anton uppercase tracking-widest text-white mb-6">Order Summary</h2>
            
            <div className="flex flex-col gap-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 scrollbar-hide">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="relative">
                    <img src={item.img} alt={item.name} className="w-16 h-20 object-cover rounded-sm border border-white/10" />
                    <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-inter text-xs font-medium leading-tight mb-1">{item.name}</h4>
                    <p className="text-white/60 font-inter text-[10px]">{item.price} DZD</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
              <div className="flex justify-between text-white/60 text-sm font-inter">
                <span>Subtotal ({totalItems} items)</span>
                <span>{totalPrice.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-white/60 text-sm font-inter">
                <span>Shipping</span>
                <span>{shippingCost.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-white text-lg font-bold font-inter mt-2 pt-4 border-t border-white/10">
                <span>Total</span>
                <span>{finalTotal.toLocaleString()} DZD</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
