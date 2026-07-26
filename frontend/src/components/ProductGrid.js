"use client";

import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { Plus, ShoppingBag } from 'lucide-react';

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({ showSaleBadge: true });
  const { addToCart } = useCart();

  useEffect(() => {
    // Fetch from backend (running on port 5001)
    Promise.all([
      fetch('http://localhost:5001/api/products').then(res => res.json()),
      fetch('http://localhost:5001/api/admin/settings').then(res => res.json())
    ])
    .then(([productsData, settingsData]) => {
      setProducts(productsData);
      setSettings(settingsData);
    })
    .catch(err => console.error("Error fetching data:", err));
  }, []);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative z-10" id="shop">
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-widest neon-glow-text">
          Trending
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="group relative glass rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer"
          >
            {/* SALE Badge */}
            {settings.showSaleBadge && product.badges?.includes('SALE') && (
              <div className="absolute top-4 left-4 z-20 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse-glow">
                SALE
              </div>
            )}

            {/* Floating Cart Icon (+) */}
            <button 
              onClick={(e) => { e.stopPropagation(); addToCart(product); }}
              className="absolute bottom-24 right-4 z-20 bg-[#d4af37] text-white p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black"
            >
              <Plus size={20} />
            </button>

            {/* Image Container */}
            <div className="relative h-48 md:h-72 w-full overflow-hidden bg-gray-200/40">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent opacity-80"></div>
            </div>

            {/* Product Info */}
            <div className="p-4 md:p-6 relative">
              <h3 className="text-sm md:text-lg font-bold tracking-wider mb-2 text-gray-900 group-hover:text-[#d4af37] transition-colors line-clamp-1">
                {product.name}
              </h3>
              <div className="flex items-center space-x-2 md:space-x-3">
                {product.salePrice ? (
                  <>
                    <span className="text-[#c5a028] font-mono font-bold">${product.salePrice}</span>
                    <span className="text-gray-500 line-through text-xs md:text-sm">${product.price}</span>
                  </>
                ) : (
                  <span className="text-gray-900 font-mono font-bold">${product.price}</span>
                )}
              </div>

              {/* Quick Add Button */}
              <button 
                onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                className="w-full mt-4 flex items-center justify-center space-x-2 bg-black/5 hover:bg-[#d4af37] hover:text-white text-gray-900 border border-gray-900/20 py-2 md:py-3 rounded-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 uppercase tracking-widest text-[10px] md:text-sm font-bold"
              >
                <ShoppingBag size={16} />
                <span>Add</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
