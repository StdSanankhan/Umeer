"use client";

import Link from 'next/link';
import { Home, Grid, LayoutGrid, User, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function MobileTaskbar() {
  const { cartCount } = useCart();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm glass rounded-full py-3 px-6 z-50 md:hidden border border-gray-200 shadow-2xl flex items-center justify-between">
      <NavItem href="/" icon={<Home size={20} />} label="Home" />
      <NavItem href="/shop" icon={<Grid size={20} />} label="Shop" />
      <NavItem href="/categories" icon={<LayoutGrid size={20} />} label="Categories" />
      <NavItem href="/account" icon={<User size={20} />} label="Account" />
      
      <Link href="/cart" className="flex flex-col items-center justify-center text-gray-500 hover:text-gray-900 transition-colors relative">
        <ShoppingCart size={20} />
        {cartCount > 0 && (
          <span className="absolute -top-1.5 -right-2 bg-[#c5a028] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
        <span className="text-[10px] mt-1">Cart</span>
      </Link>
    </div>
  );
}

function NavItem({ href, icon, label }) {
  return (
    <Link href={href} className="flex flex-col items-center justify-center text-gray-500 hover:text-[#d4af37] transition-colors">
      {icon}
      <span className="text-[10px] mt-1">{label}</span>
    </Link>
  );
}
