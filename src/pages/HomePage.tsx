import React from 'react';
import { PromptInput } from '../components/features/PromptInput';
import { ImageDisplay } from '../components/features/ImageDisplay';
import { InspirationGallery } from '../components/features/InspirationGallery';

export const HomePage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <header className="mb-16 text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-5xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 tracking-tight" style={{ fontFamily: '"Cinzel", serif' }}>
          释放无限想象
        </h1>
        <p className="text-zinc-500 text-lg font-light tracking-wide">
          用 AI 编织你的梦境
        </p>
      </header>

      <div className="space-y-8">
        <ImageDisplay />
        <PromptInput />
        <InspirationGallery />
      </div>
    </div>
  );
};
