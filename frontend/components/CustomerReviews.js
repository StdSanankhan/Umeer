"use client";

import { useRef, useState, useEffect } from "react";
import { Play, ChevronLeft, ChevronRight, Video } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function CustomerReviews() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [reviewList, setReviewList] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("http://localhost:5001/api/reviews");
        const data = await res.json();
        if (data && data.length > 0) {
          setReviewList(data);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };
    fetchReviews();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-neon-purple font-bold tracking-widest text-sm mb-4">COMMUNITY</p>
            <h2 className="text-5xl font-black tracking-tighter">WHAT THEY SAY</h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="p-4 glass rounded-full hover:bg-neon-blue hover:text-white transition-all shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-4 glass rounded-full hover:bg-neon-blue hover:text-white transition-all shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8"
        >
          {reviewList.length > 0 ? reviewList.map((review) => (
            <div 
              key={review.id}
              className="flex-shrink-0 w-80 md:w-[450px] aspect-[16/9] relative rounded-[40px] overflow-hidden snap-start group cursor-pointer shadow-2xl bg-black"
              onClick={() => setActiveVideo(review.video)}
            >
              <video 
                src={review.video}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
              

 
              <div className="absolute bottom-8 left-8">
                <h4 className="text-white text-xl font-bold tracking-tight">{review.name}</h4>
                <p className="text-white/70 text-sm font-medium">{review.role}</p>
              </div>
            </div>
          )) : (
            <div className="w-full text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-100">
               <Video className="w-12 h-12 text-gray-200 mx-auto mb-4" />
               <p className="font-bold text-gray-300 uppercase tracking-widest text-xs caps">No video reviews yet</p>
            </div>
          )}
        </div>
      </div>

      {activeVideo && (
        <div 
          className="fixed inset-0 z-[150] bg-black flex items-center justify-center p-4 md:p-20"
          onClick={() => setActiveVideo(null)}
        >
          <video 
            src={activeVideo} 
            className="w-full h-full object-contain rounded-3xl" 
            controls 
            autoPlay
          />
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setActiveVideo(null);
            }}
            className="absolute top-8 right-8 text-white p-4 hover:bg-white/10 rounded-full transition-colors"
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
}
