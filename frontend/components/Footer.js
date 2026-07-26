"use client";

import { useState } from "react";
import Link from "next/link";
import { Code, MessageSquare, Camera, Mail } from "lucide-react";
import ContactModal from "./ContactModal";

export default function Footer() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-white border-t border-gray-100 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="text-3xl font-black tracking-tighter">FLEXORA</span>
              <div className="w-2 h-2 rounded-full bg-neon-blue neon-glow-blue" />
            </Link>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-8">
              The future of premium technology and lifestyle. Experience innovation through every detail.
            </p>

          </div>

          <div>
            <h4 className="font-bold tracking-widest text-xs uppercase mb-6 text-gray-400">Shop</h4>
            <ul className="space-y-4 font-medium text-sm text-gray-500">
              <li><Link href="/#shop" className="hover:text-neon-blue transition-colors">New Arrivals</Link></li>
              <li><Link href="/#categories" className="hover:text-neon-blue transition-colors">Categories</Link></li>
              <li><Link href="/#shop" className="hover:text-neon-blue transition-colors">Best Sellers</Link></li>
              <li><Link href="/#shop" className="hover:text-neon-blue transition-colors">Offers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold tracking-widest text-xs uppercase mb-6 text-gray-400">Support</h4>
            <ul className="space-y-4 font-medium text-sm text-gray-500">
              <li><Link href="/account" className="hover:text-neon-purple transition-colors">Account</Link></li>
              <li><Link href="/orders" className="hover:text-neon-purple transition-colors">Orders</Link></li>
              <li><button onClick={() => setIsContactModalOpen(true)} className="hover:text-neon-purple transition-colors text-left w-full">Contact Us</button></li>
              <li><Link href="/faq" className="hover:text-neon-purple transition-colors">FAQs</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 font-medium">
          <p>© 2026 FLEXORA. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>

      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </>
  );
}
