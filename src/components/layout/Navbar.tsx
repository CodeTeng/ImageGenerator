import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Image as ImageIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Navbar: React.FC = () => {
  return (
    <nav className="border-b border-zinc-800 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-fuchsia-500 tracking-tighter" style={{ fontFamily: '"Cinzel", serif' }}>
            Teng.AI
          </span>
        </div>

        {/* Center Tabs */}
        <div className="flex items-center gap-1 bg-zinc-900/50 p-1 rounded-full border border-zinc-800">
          <NavLink
            to="/"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-zinc-800 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
              )
            }
          >
            <Compass className="w-4 h-4" />
            探索
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-zinc-800 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
              )
            }
          >
            <ImageIcon className="w-4 h-4" />
            观光
          </NavLink>
        </div>

        {/* Placeholder for right side (e.g. User Profile in future) */}
        <div className="w-[100px]"></div>
      </div>
    </nav>
  );
};
