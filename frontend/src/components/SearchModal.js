"use client";

import { useState, useEffect } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import Link from 'next/link';

// Smart Fuzzy Search Logic
const fuzzySearch = (query, products) => {
  if (!query) return [];
  const queryLower = query.toLowerCase();
  
  const results = products.map(product => {
    let score = 0;
    const nameLower = product.name.toLowerCase();
    const categoryLower = product.category.toLowerCase();

    // 1. Exact/substring match -> score 100
    if (nameLower.includes(queryLower)) {
      score += 100;
    } else if (categoryLower.includes(queryLower)) {
      score += 80;
    } else {
      // 2. Word matching
      const queryWords = queryLower.split(' ');
      const nameWords = nameLower.split(' ');
      
      let wordMatches = 0;
      queryWords.forEach(qw => {
        if (nameWords.some(nw => nw.includes(qw) || qw.includes(nw))) {
          wordMatches++;
        }
      });
      score += (wordMatches / queryWords.length) * 70;
      
      // 3. Character overlap (typo tolerance)
      let charMatches = 0;
      for (let char of queryLower) {
        if (nameLower.includes(char)) charMatches++;
      }
      if (charMatches > 0 && queryLower.length > 0) {
        score += (charMatches / queryLower.length) * 30;
      }
    }

    return { ...product, score };
  });

  // Only show results with score > 60
  return results.filter(r => r.score > 60).sort((a, b) => b.score - a.score);
};

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetch('http://localhost:5001/api/products')
        .then(res => res.json())
        .then(data => setProducts(data))
        .catch(err => console.error(err));
      // Focus input
      setTimeout(() => {
        document.getElementById('searchInput')?.focus();
      }, 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    setResults(fuzzySearch(query, products));
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex flex-col items-center pt-32 px-4 transition-opacity duration-300">
      <button 
        className="absolute top-8 right-8 text-gray-900 hover:text-[#d4af37]"
        onClick={onClose}
      >
        <X size={32} />
      </button>

      <div className="w-full max-w-3xl relative">
        <div className="relative">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={28} />
          <input
            id="searchInput"
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white border-2 border-gray-200 rounded-full py-6 pl-20 pr-6 text-2xl text-gray-900 outline-none focus:border-[#d4af37] focus:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all"
          />
        </div>

        {/* Results */}
        {query && (
          <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-4 max-h-[60vh] overflow-y-auto shadow-lg">
            {results.length > 0 ? (
              <ul className="space-y-4">
                {results.map(product => (
                  <li key={product.id} className="flex items-center space-x-6 p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer" onClick={onClose}>
                    <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 group-hover:text-[#d4af37]">{product.name}</h4>
                      <p className="text-[#c5a028] font-mono">${product.price}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-12 text-gray-400 text-lg">
                No results found for "{query}"
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
