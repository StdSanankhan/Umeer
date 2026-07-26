"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomTaskbar from "@/components/BottomTaskbar";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function WishlistPage() {
  const router = useRouter();
  const { addToCart } = useCart();
  const [wishlistItems, setWishlistItems] = useState([
    { id: 1, name: "FLEX COVER", price: "Rs. 4,999", image: "/assets/product1.png" },
  ]);

  const handleDelete = (id) => {
    setWishlistItems((prev) => prev.filter(item => item.id !== id));
  };

  const handleCheckout = (product) => {
    addToCart(product);
    router.push("/cart");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="flex items-center gap-4 mb-12">
          <Link href="/account" className="p-2 hover:bg-gray-100 rounded-full transition-all">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-4xl font-black tracking-tighter uppercase leading-none">Wishlist</h1>
          <span className="text-gray-300 font-bold ml-2">({wishlistItems.length})</span>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div key={item.id} className="glass bg-white p-4 rounded-[40px] border-white/50 border group hover:scale-[1.02] transition-all flex flex-col cursor-pointer" onClick={() => handleCheckout(item)}>
                <div className="aspect-square relative bg-gray-50 rounded-[32px] overflow-hidden mb-4">
                  <Image src={item.image} alt={item.name} fill className="object-contain p-8" />
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(item.id);
                    }}
                    className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm z-10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-bold text-lg uppercase tracking-tight mb-1">{item.name}</h3>
                <p className="text-gray-500 text-xs mb-4">Elite Series Next-Gen</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-black text-xl">{item.price}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCheckout(item);
                    }}
                    className="bg-black text-white p-3 rounded-2xl hover:bg-neon-blue transition-colors shadow-lg"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <Heart className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Wishlist is empty</h2>
            <p className="text-gray-500 mb-8">Save your favorite items to see them here.</p>
            <Link href="/#shop" className="bg-black text-white px-8 py-3 rounded-full font-bold">
              Explore Products
            </Link>
          </div>
        )}
      </div>

      <Footer />
      <BottomTaskbar />
    </main>
  );
}
