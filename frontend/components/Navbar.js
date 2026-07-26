"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount, isMenuOpen, setIsMenuOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery.trim())}#shop`);
    } else {
      router.push("/");
    }
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-3 md:px-6 py-3 md:py-5",
          isScrolled ? "glass py-2 md:py-4 shadow-sm" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-6 mt-1 flex-shrink-0">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-3 -ml-2 hover:bg-gray-100/50 rounded-full transition-all text-foreground"
            >
              <Menu className="w-7 h-7" />
            </button>
            
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="relative h-8 md:h-10 w-28 md:w-52 flex items-center justify-start overflow-hidden">
                <Image 
                  src="/assets/logo-header-black.png" 
                  alt="Flexora Logo" 
                  fill
                  className="object-contain object-left scale-[1.3] md:scale-[1.8] origin-left"
                />
              </div>
            </Link>
          </div>

          {/* Search Bar - All Devices */}
          <form className="flex flex-1 min-w-0 ml-4 md:mx-10" onSubmit={handleSearch}>
            <div className="relative w-full min-w-0">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-100 border-none rounded-full py-3 md:py-4 px-10 md:px-12 focus:ring-2 focus:ring-neon-blue transition-all outline-none text-sm md:text-base text-foreground placeholder:text-gray-400 font-medium"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400 transition-colors" />
            </div>
          </form>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 backdrop-blur-sm",
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Sidebar */}
      <div 
        className={cn(
          "fixed top-0 left-0 bottom-0 z-[70] w-80 glass transition-transform duration-500 ease-out p-8 flex flex-col shadow-2xl",
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between mb-12">
          <Link href="/" className="text-2xl font-bold tracking-tighter">
            FLEXORA
          </Link>
          <button onClick={() => setIsMenuOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col gap-6 text-xl font-medium">
          {["Home", "Categories", "Shop", "Account", "Orders"].map((item) => {
            let href = `/${item.toLowerCase()}`;
            if (item === 'Home') href = '/';
            if (item === 'Categories') href = '/#categories';
            if (item === 'Shop') href = '/#shop';
            return (
              <Link 
                key={item} 
                href={href}
                className="hover:text-neon-blue transition-colors flex items-center gap-4 group"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
                <div className="w-0 h-[2px] bg-neon-blue transition-all group-hover:w-8" />
              </Link>
            )
          })}
        </div>

        <div className="mt-auto p-4 border-t border-gray-200">
          <p className="text-gray-500 text-sm">© 2026 FLEXORA</p>
        </div>
      </div>
    </>
  );
}
