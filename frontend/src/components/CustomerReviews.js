"use client";

import { useState, useEffect } from 'react';
import { Play, X, Star } from 'lucide-react';

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5001/api/reviews')
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="py-20 bg-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-widest neon-glow-text">
          Community
        </h2>
      </div>

      {/* Horizontal scroll with snap */}
      <div className="flex overflow-x-auto gap-6 px-6 pb-12 snap-x snap-mandatory hide-scrollbar max-w-7xl mx-auto">
        {reviews.map((review) => (
          <div 
            key={review.id} 
            className="relative flex-none w-[280px] h-[400px] rounded-2xl overflow-hidden cursor-pointer snap-center group opacity-80 hover:opacity-100 transition-all duration-700 hover:scale-[1.05]"
            onClick={() => setActiveVideo(review.videoUrl)}
          >
            {/* Video Thumbnail/Poster via simple styling or video element */}
            <video 
              src={review.videoUrl} 
              className="w-full h-full object-cover"
              muted
              loop
              playsInline
              onMouseOver={e => e.target.play()}
              onMouseOut={e => { e.target.pause(); e.target.currentTime = 0; }}
            ></video>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/10 transition-colors duration-500 flex flex-col justify-between p-6">
              <div className="self-end bg-white/80 p-3 rounded-full backdrop-blur-md shadow-lg">
                <Play className="text-[#d4af37] fill-[#d4af37]" size={24} />
              </div>
              <div>
                <div className="flex text-[#d4af37] mb-2 drop-shadow-md">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-current" />
                  ))}
                </div>
                <h4 className="font-bold text-lg text-white drop-shadow-md">{review.user}</h4>
                <p className="text-sm text-gray-200 drop-shadow-md">{review.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex items-center justify-center">
          <button 
            className="absolute top-6 right-6 text-gray-900 hover:text-[#d4af37] z-[110]"
            onClick={() => setActiveVideo(null)}
          >
            <X size={32} />
          </button>
          <video 
            src={activeVideo} 
            className="w-full h-full max-h-screen object-contain"
            autoPlay
            controls
          ></video>
        </div>
      )}

      {/* Custom Scrollbar hiding class just for this area */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
