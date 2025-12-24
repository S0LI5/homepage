import React from 'react';

interface CardProps {
  image: string;
  title: string;
  progress?: number;
  tag?: string;
  rank?: number;
  variant?: 'default' | 'wide';
}

export const Card: React.FC<CardProps> = ({ image, title, progress, tag, rank, variant = 'default' }) => {
  return (
    <div className={`relative group cursor-pointer flex-shrink-0 ${variant === 'wide' ? 'w-80' : 'w-64'}`}>
      {rank && (
        <div className="absolute -left-4 top-0 text-[150px] font-serif font-bold text-[#B5B5B5]/20 leading-none z-0">
          {rank}
        </div>
      )}
      
      <div className={`relative z-10 bg-white rounded-2xl overflow-hidden shadow-lg transition-transform duration-300 group-hover:scale-105 ${rank ? 'ml-12' : ''}`}>
        <div className="relative aspect-video">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50">
              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white">
          <h3 className="font-sans font-semibold text-base text-[#222222] mb-2">{title}</h3>
          
          {progress !== undefined && (
            <div className="w-full h-1 bg-[#DFDFDF] rounded-full overflow-hidden mt-2">
              <div 
                className="h-full bg-[#D6A562] rounded-full" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}
        </div>

        {tag && (
          <div className="absolute bottom-0 left-0 right-0 bg-[#D6A562] py-1 px-4 text-center">
            <span className="text-white font-sans font-semibold text-[10px] uppercase">{tag}</span>
          </div>
        )}
      </div>
    </div>
  );
};
