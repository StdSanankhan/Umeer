"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CategoryShowcase() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5001/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative z-10 bg-white">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-widest neon-glow-text">
          Collections
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link href={`/categories/${category.id}`} key={category.id}>
            <div className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer">
              
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full bg-white">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.1]"
                />
              </div>

              {/* Gradient overlay (white 80%) */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-transparent z-10 transition-colors duration-500 group-hover:from-[#d4af37]/40 group-hover:via-[#d4af37]/20"></div>

              {/* Text */}
              <div className="absolute bottom-8 left-8 z-20">
                <h3 className="text-3xl font-bold uppercase tracking-widest text-gray-900 group-hover:text-white transition-colors drop-shadow-md">
                  {category.name}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
