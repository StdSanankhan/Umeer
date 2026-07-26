"use client";

import { useState, useEffect, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductModal from "@/components/ProductModal";
import CustomerReviews from "@/components/CustomerReviews";
import Footer from "@/components/Footer";
import BottomTaskbar from "@/components/BottomTaskbar";
import { useCart } from "@/context/CartContext";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";

const initialProducts = [
  { id: 1, name: "FLEX COVER", price: "$49", image: "/assets/product1.png", description: "Premium matte black iPhone case with precision-cut camera protection and FLEXORA signature branding." },
  { id: 2, name: "MAGSAFE WALLET", price: "$39", image: "/assets/product2.png", description: "Slim magnetic card holder with premium sage leather finish. Holds up to 3 cards securely." },
  { id: 3, name: "FLEX COVER PRO", price: "$59", image: "/assets/product1.png", description: "Enhanced grip, military-grade drop protection with the same sleek FLEXORA aesthetic." },
  { id: 4, name: "MAGSAFE WALLET ELITE", price: "$49", image: "/assets/product2.png", description: "Premium edition with RFID blocking technology and reinforced magnetic attachment." },
];

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.get("search");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { addToCart } = useCart();

  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState({ showOffers: false });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes, setRes] = await Promise.all([
          fetch("http://localhost:5001/api/products"),
          fetch("http://localhost:5001/api/categories"),
          fetch("http://localhost:5001/api/admin/settings")
        ]);
        if (prodRes.ok) {
          const data = await prodRes.json();
          if (data && data.length > 0) setProducts(data);
        }
        if (catRes.ok) setCategories(await catRes.json());
        if (setRes.ok) setSettings(await setRes.json());
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Categories Section - Dynamic from Admin */}
      {categories.length > 0 && (
        <section id="categories" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-black tracking-tighter mb-12 uppercase">Explore Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="group relative h-48 sm:h-64 md:h-96 overflow-hidden rounded-2xl md:rounded-3xl bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                  <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-20 pr-2">
                    <h3 className="text-white text-lg sm:text-xl md:text-3xl font-black tracking-tighter uppercase leading-tight">{cat.name}</h3>
                  </div>
                  <div
                    className="absolute inset-0 group-hover:scale-110 transition-transform duration-700 ease-out bg-cover bg-center"
                    style={{ backgroundImage: cat.image ? `url('${cat.image}')` : 'none', backgroundColor: '#111' }}
                  />
                  <div className="absolute inset-0 group-hover:bg-neon-blue/20 transition-colors duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product Grid Section */}
      <section id="shop" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-neon-blue font-bold tracking-widest text-sm mb-4">
                {search ? `SEARCH RESULTS FOR "${search.toUpperCase()}"` : (selectedCategory === 'all' ? 'NEW ARRIVALS' : selectedCategory.toUpperCase())}
              </p>
              <h2 className="text-5xl font-black tracking-tighter uppercase">
                {search ? 'Matching Products' : (selectedCategory === 'all' ? 'Summer Drop 26' : `${selectedCategory} Collection`)}
              </h2>
            </div>
            {(selectedCategory !== 'all' || search) && (
              <button 
                onClick={() => {
                   setSelectedCategory('all');
                   router.push('/');
                }}
                className="bg-black text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-neon-blue transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
            {products
              .filter(p => {
                // Category Filter
                if (selectedCategory !== 'all') {
                   if (!p.category) return false;
                   return p.category.toLowerCase() === selectedCategory.toLowerCase();
                }
                return true;
              })
              .map(p => {
                let score = 0;
                if (search) {
                  const q = search.toLowerCase().trim();
                  const n = p.name.toLowerCase();
                  
                  // 1. Exact or Substring match (Best)
                  if (n.includes(q)) score = 100;
                  else {
                    // 2. Word-based match (Good)
                    const searchWords = q.split(/\s+/);
                    const nameWords = n.split(/\s+/);
                    let wordMatches = 0;
                    searchWords.forEach(sw => {
                      if (nameWords.some(nw => nw.includes(sw) || sw.includes(nw))) wordMatches++;
                    });
                    
                    const wordScore = (wordMatches / searchWords.length) * 80;
                    
                    // 3. Character overlap (Last resort for typos)
                    const chars = q.replace(/\s+/g, '').split('');
                    let charMatches = 0;
                    chars.forEach(c => { if (n.includes(c)) charMatches++; });
                    const charScore = (charMatches / chars.length) * 40;
                    
                    score = Math.max(wordScore, charScore);
                  }
                } else {
                  score = 100;
                }
                return { ...p, _score: score };
              })
              .filter(p => p._score >= 60) // Increased threshold
              .sort((a, b) => b._score - a._score)
              .map((product) => (
              <div 
                key={product._id || product.id} 
                onClick={() => handleProductClick(product)}
                className="glass rounded-[24px] md:rounded-[40px] p-2 md:p-4 group transition-all duration-500 hover:scale-105 hover:neon-glow-blue border-white/50 border cursor-pointer flex flex-col"
              >
                <div className="aspect-square relative rounded-[18px] md:rounded-[32px] overflow-hidden bg-white mb-3 md:mb-6">
                  {settings.showOffers && product.originalPrice && (
                    <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] md:text-xs font-black px-3 py-1 rounded-full shadow-lg shadow-red-500/30 animate-pulse">
                      SALE
                    </div>
                  )}
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-4 md:p-8 group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Immediate Add to Cart Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="bg-white/90 backdrop-blur text-black font-bold py-2 px-4 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 text-xs md:text-sm hover:bg-neon-blue hover:text-white"
                    >
                      QUICK ADD
                    </button>
                  </div>
                </div>
                <div className="px-2 md:px-4 pb-2 md:pb-4 flex flex-col flex-grow">
                  <h4 className="text-[13px] md:text-xl font-bold tracking-tight mb-1 uppercase line-clamp-2 leading-tight">{product.name}</h4>
                  <p className="text-gray-500 text-[10px] md:text-sm mb-2 md:mb-4 hidden sm:block">Elite Series Next-Gen</p>
                  <div className="flex items-center justify-between mt-auto pt-2">
                    <div className="flex flex-col">
                      {settings.showOffers && product.originalPrice && (
                        <span className="text-[10px] md:text-sm text-gray-400 line-through font-bold">
                          Rs. {product.originalPrice}
                        </span>
                      )}
                      <span className="text-lg md:text-2xl font-black text-black">
                        Rs. {product.price}
                      </span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="bg-foreground text-white p-2 md:p-3 rounded-xl md:rounded-2xl hover:bg-neon-blue transition-all duration-300 opacity-0 md:opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 shadow-xl"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CustomerReviews />
      <Footer />
      <BottomTaskbar />

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          onAddToCart={addToCart}
        />
      )}
    </main>
  );
}
