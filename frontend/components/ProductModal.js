"use client";

import { X, ShoppingCart, CreditCard } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function ProductModal({ product, isOpen, onClose, onAddToCart }) {
  const [animationState, setAnimationState] = useState("closed");
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setAnimationState("opening");
      const timer = setTimeout(() => setAnimationState("open"), 10);
      return () => clearTimeout(timer);
    } else {
      setAnimationState("closing");
      const timer = setTimeout(() => setAnimationState("closed"), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (animationState === "closed") return null;

  return (
    <div 
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300",
        animationState === "open" ? "bg-black/40 backdrop-blur-md opacity-100" : "bg-black/0 backdrop-blur-0 opacity-0"
      )}
      onClick={onClose}
    >
      <div 
        className={cn(
          "bg-white w-full max-w-4xl rounded-[40px] overflow-hidden shadow-2xl transition-all duration-500 flex flex-col md:flex-row",
          animationState === "open" ? "scale-100 translate-y-0 opacity-100" : "scale-90 translate-y-10 opacity-0"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Product Image */}
        <div className="md:w-1/2 bg-gray-50 flex items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-transparent" />
          <div className="relative w-full aspect-square">
            <Image 
              src={product.image || "/assets/product1.png"} 
              alt={product.name} 
              fill 
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Right: Details */}
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="mb-2 flex items-center gap-2">
            <span className="text-neon-blue font-bold tracking-widest text-[10px] uppercase bg-neon-blue/10 px-2 py-1 rounded">PREMIUM EDITION</span>
          </div>
          
          <h2 className="text-4xl font-black tracking-tighter mb-4 uppercase">{product.name}</h2>
          <p className="text-3xl font-black text-neon-blue mb-8">
            Rs. {String(product.price).replace(/[^0-9.]/g, '')}
          </p>
          
          <div className="space-y-6 mb-12">
            <div>
              <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">DESCRIPTION</h4>
              <p className="text-gray-600 leading-relaxed">
                {product.description || "The next generation of high-performance technology. Designed for those who demand excellence and futuristic aesthetics in their daily life."}
              </p>
            </div>
          </div>

          <div className="mt-auto space-y-4">
            <button 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full bg-foreground text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              ADD TO CART
            </button>
            <button 
              onClick={() => {
                onAddToCart(product);
                onClose();
                router.push("/cart");
              }}
              className="w-full bg-white border-2 border-gray-100 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-50 hover:scale-[1.02] active:scale-95 transition-all text-foreground"
            >
              <CreditCard className="w-5 h-5 text-neon-blue" />
              BUY NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
