import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import logo from '../assets/logo.png';
import avatar from '../assets/avatar.jpg';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-10 py-4 bg-transparent absolute top-0 left-0 right-0 z-50">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Jiugong Logo" className="h-10 w-10 rounded-full object-cover" />
          <span className="text-white font-serif font-bold text-lg">jiugong international</span>
        </div>
        <nav className="flex items-center gap-6">
          <a href="#" className="text-white font-sans font-semibold text-sm hover:text-primary transition-colors">Home</a>
          <a href="#" className="text-white font-sans font-semibold text-sm hover:text-primary transition-colors">Categories</a>
          <a href="#" className="text-white font-sans font-semibold text-sm hover:text-primary transition-colors">New Releases</a>
          <a href="#" className="text-white font-sans font-semibold text-sm hover:text-primary transition-colors">My List</a>
        </nav>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
          <Search className="w-5 h-5 text-white" />
        </button>
        
        <div className="flex items-center gap-2 border border-white/20 rounded-full px-3 py-1 bg-white/5">
          <div className="w-4 h-4 rounded-full border border-white flex items-center justify-center">
             <span className="text-[10px] text-white">EN</span>
          </div>
          <span className="text-white font-sans font-semibold text-sm">english</span>
        </div>

        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
          <img src={avatar} alt="User Avatar" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};
