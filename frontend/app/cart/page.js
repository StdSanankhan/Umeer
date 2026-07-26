"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomTaskbar from "@/components/BottomTaskbar";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight, User, Mail, Phone, MapPin, CreditCard, ChevronLeft, CheckCircle2 } from "lucide-react";

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const cartCount = cartItems.length;
  const [step, setStep] = useState(1); // 1: Cart, 2: Details, 3: Success
  const [settings, setSettings] = useState(null);
  
  useEffect(() => {
    fetch("http://localhost:5001/api/admin/settings")
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error("Error fetching settings:", err));
  }, []);
  
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "COD"
  });

  const total = cartItems.reduce((acc, item) => {
    const priceValue = typeof item.price === "string" 
      ? parseFloat(item.price.replace(/[^0-9.]/g, '')) 
      : item.price;
    return acc + (isNaN(priceValue) ? 0 : priceValue);
  }, 0);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5001/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items: cartItems,
          totalPrice: total
        })
      });
      if (res.ok) {
        setStep(3);
        if (typeof clearCart === 'function') clearCart();
      } else {
        const errData = await res.json().catch(() => ({}));
        alert(`Failed to place order: ${errData.message || res.statusText || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("Network error. Could not reach server.");
    }
  };

  if (step === 3) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter uppercase mb-4">Order Received!</h1>
          <p className="text-gray-500 max-w-md mb-12 font-medium">Thank you for shopping with FLEXORA. Your order is being processed and will be delivered shortly.</p>
          <Link href="/" className="bg-black text-white px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all uppercase tracking-widest shadow-xl shadow-black/20">
            Back to Home
          </Link>
        </div>
        <Footer />
        <BottomTaskbar />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Header with back button for step 2 */}
        <div className="flex items-center gap-4 mb-12">
          {step === 2 && (
            <button onClick={() => setStep(1)} className="p-3 bg-white rounded-2xl hover:bg-gray-100 transition-all mr-2">
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          <h1 className="text-5xl font-black tracking-tighter uppercase">
            {step === 1 ? "Your Bag" : "Checkout Details"}
          </h1>
          <div className="h-[2px] flex-1 bg-black/5" />
          {step === 1 && <span className="text-xl font-bold opacity-30">({cartCount})</span>}
        </div>

        {cartCount === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Your bag is empty</h2>
            <p className="text-gray-500 mb-8 max-w-xs">Looks like you haven't added anything to your collection yet.</p>
            <Link href="/#shop" className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-neon-blue transition-colors flex items-center gap-2 group">
              Start Shopping
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Cart Items or Form */}
            <div className="lg:col-span-2 space-y-4">
              {step === 1 ? (
                cartItems.map((item) => (
                  <div key={item.cartId} className="glass bg-white p-6 rounded-[32px] border-white/50 border flex gap-6 items-center">
                    <div className="relative w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-contain p-4" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg uppercase tracking-tight">{item.name}</h3>
                      <p className="text-gray-500 text-sm">Elite Series Next-Gen</p>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <p className="font-black text-xl mb-2">Rs. {String(item.price).replace(/[^0-9.]/g, '')}</p>
                      <button 
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-gray-400 hover:text-red-500 transition-colors bg-gray-50 p-2 rounded-xl hover:bg-red-50"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="glass bg-white p-8 md:p-12 rounded-[40px] border-white/50 border space-y-8">
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                          <input 
                            required
                            placeholder="John Doe"
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-black outline-none transition-all font-bold"
                            value={formData.customerName}
                            onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                          <input 
                            required
                            type="email"
                            placeholder="john@example.com"
                            className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-black outline-none transition-all font-bold"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                        <input 
                          required
                          placeholder="+92 300 1234567"
                          className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-black outline-none transition-all font-bold"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Shipping Address</label>
                      <div className="relative">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                        <textarea 
                          required
                          rows={3}
                          placeholder="House #, Street, City, ZIP Code"
                          className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-black outline-none transition-all font-bold resize-none"
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-4">
                      <label className="text-[10px] font-black tracking-widest text-gray-400 uppercase ml-4">Payment Method</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button 
                          type="button"
                          onClick={() => setFormData({...formData, paymentMethod: "COD"})}
                          className={`p-6 rounded-[32px] border-2 transition-all text-left flex items-start gap-4 ${formData.paymentMethod === 'COD' ? 'border-black bg-black text-white' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                        >
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${formData.paymentMethod === 'COD' ? 'border-white' : 'border-gray-200'}`}>
                            {formData.paymentMethod === 'COD' && <div className="w-3 h-3 bg-white rounded-full animate-scale" />}
                          </div>
                          <div>
                            <p className="font-bold uppercase tracking-tight">Cash on Delivery</p>
                            <p className={`text-[10px] font-medium leading-tight mt-1 ${formData.paymentMethod === 'COD' ? 'text-white/60' : 'text-gray-400'}`}>Pay when you receive the product.</p>
                          </div>
                        </button>
                        <button 
                          type="button"
                          onClick={() => setFormData({...formData, paymentMethod: "Bank"})}
                          className={`p-6 rounded-[32px] border-2 transition-all flex flex-col gap-4 text-left ${formData.paymentMethod === 'Bank' ? 'border-black bg-black text-white' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                        >
                          <div className="flex items-start gap-4 w-full">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${formData.paymentMethod === 'Bank' ? 'border-white' : 'border-gray-200'}`}>
                              {formData.paymentMethod === 'Bank' && <div className="w-3 h-3 bg-white rounded-full animate-scale" />}
                            </div>
                            <div className="flex-1">
                              <p className="font-bold uppercase tracking-tight">Bank Transfer</p>
                              <p className={`text-[10px] font-medium leading-tight mt-1 ${formData.paymentMethod === 'Bank' ? 'text-white/60' : 'text-gray-400'}`}>Direct payment to our account.</p>
                            </div>
                          </div>
                          {formData.paymentMethod === 'Bank' && settings?.bankDetails && (
                            <div className="w-full p-4 bg-white/10 rounded-2xl border border-white/20">
                              <p className="text-[10px] font-black tracking-widest text-white/50 uppercase mb-2">Account Details</p>
                              <p className="text-xs font-bold whitespace-pre-wrap leading-relaxed text-white">
                                {settings.bankDetails}
                              </p>
                            </div>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Order Summary */}
            <div className="space-y-6">
              <div className="glass bg-white p-8 rounded-[40px] border-white/50 border shadow-sm sticky top-32">
                <h3 className="text-xl font-bold mb-6 uppercase tracking-tighter">Order Summary</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-bold text-black">Rs. {total}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span>
                    <span className="font-bold text-green-500 uppercase text-xs tracking-widest">Free</span>
                  </div>
                  <div className="h-[1px] bg-black/5" />
                  <div className="flex justify-between text-xl font-black">
                    <span>Total</span>
                    <span>Rs. {total}</span>
                  </div>
                </div>
                
                {step === 1 ? (
                  <button 
                    onClick={() => setStep(2)}
                    className="w-full bg-black text-white py-5 rounded-2xl font-bold hover:bg-neon-blue transition-colors flex items-center justify-center gap-2 group"
                  >
                    Proceed to Details
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button 
                    onClick={handlePlaceOrder}
                    disabled={!formData.customerName || !formData.address || !formData.phone}
                    className="w-full bg-black text-white py-5 rounded-2xl font-bold hover:bg-neon-blue transition-colors flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Place Order (Rs. {total})
                    <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                )}
              </div>
              <p className="text-center text-xs text-gray-400">Secure encrypted checkout powered by FLEXORA</p>
            </div>
          </div>
        )}
      </div>

      <Footer />
      <BottomTaskbar />
    </main>
  );
}
