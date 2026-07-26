"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Menu, X, ShoppingCart, Search as SearchIcon, User } from 'lucide-react';
import SearchModal from './SearchModal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount, isMobileMenuOpen, setIsMobileMenuOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'glass py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-900"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-widest text-[#d4af37] uppercase neon-glow-text">
            FLEXORA
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/shop">Shop</NavLink>
            <NavLink href="/categories">Categories</NavLink>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6 text-gray-900">
            <button 
              className="hover:text-[#d4af37] transition-colors"
              onClick={() => setIsSearchOpen(true)}
            >
              <SearchIcon size={20} />
            </button>
            <button className="hidden md:block hover:text-[#d4af37] transition-colors">
              <User size={20} />
            </button>
            <div className="relative cursor-pointer hover:text-[#d4af37] transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#c5a028] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </div>
          </div>

        </div>
      </nav>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Sidebar Overlay */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Mobile Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full w-64 bg-white z-[70] transform transition-transform duration-500 ease-out md:hidden border-r border-gray-200 shadow-xl ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 flex justify-between items-center border-b border-gray-200">
          <span className="text-xl font-bold text-gray-900 tracking-widest">MENU</span>
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-900 hover:text-[#d4af37] transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="flex flex-col p-6 space-y-6 text-lg">
          <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link href="/shop" className="text-gray-600 hover:text-gray-900 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
          <Link href="/categories" className="text-gray-600 hover:text-gray-900 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Categories</Link>
          <Link href="/account" className="text-gray-600 hover:text-gray-900 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Account</Link>
        </div>
      </div>
    </>
  );
}

function NavLink({ href, children }) {
  return (
    <Link href={href} className="group relative text-sm uppercase tracking-wider text-gray-700 hover:text-gray-900 transition-colors">
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#d4af37] transition-all duration-300 group-hover:w-full"></span>
    </Link>
  );
}
