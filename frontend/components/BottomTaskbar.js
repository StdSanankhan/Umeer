"use client";

import { Home, ShoppingBag, User, ShoppingCart, Layers } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function BottomTaskbar() {
  const router = useRouter();
  const { cartCount, setIsMenuOpen } = useCart();

  const handleNav = (path) => {
    setIsMenuOpen(false);
    router.push(path);
  };

  return (
    <div className="md:hidden fixed bottom-6 left-6 right-6 z-[90]">
      <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-gray-100 border flex items-center justify-around p-4">
        <button onClick={() => handleNav("/")} className="flex flex-col items-center gap-1 text-foreground/60 hover:text-neon-blue transition-colors">
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Home</span>
        </button>
        <button onClick={() => handleNav("/#shop")} className="flex flex-col items-center gap-1 text-foreground/60 hover:text-neon-blue transition-colors">
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Shop</span>
        </button>
        <button onClick={() => handleNav("/#categories")} className="flex flex-col items-center gap-1 text-foreground/60 hover:text-neon-blue transition-colors">
          <Layers className="w-5 h-5" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Categories</span>
        </button>
        <button onClick={() => handleNav("/account")} className="flex flex-col items-center gap-1 text-foreground/60 hover:text-neon-blue transition-colors">
          <User className="w-5 h-5" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Account</span>
        </button>
        <button 
          onClick={() => handleNav("/cart")} 
          className="relative flex flex-col items-center gap-1 text-foreground/60 hover:text-neon-blue transition-colors cursor-pointer z-20"
        >
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-neon-purple text-white text-[8px] flex items-center justify-center rounded-full neon-glow-purple pointer-events-none">
              {cartCount}
            </span>
          )}
          <span className="text-[10px] font-bold tracking-widest uppercase">Cart</span>
        </button>
      </div>
    </div>
  );
}
