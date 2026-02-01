import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Download, ImageIcon } from 'lucide-react';

export const ImageDisplay: React.FC = () => {
  const { 
    isGenerating, 
    currentImage
  } = useAppStore();

  const handleDownload = async () => {
    if (!currentImage) return;
    
    try {
      const response = await fetch(currentImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `generated-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('Failed to download image:', err);
    }
  };

  return (
    <div className="space-y-4">
      {/* Only show card if generating or has image */}
      {(isGenerating || currentImage) && (
        <Card className="overflow-hidden min-h-[400px] flex items-center justify-center bg-zinc-950 border-zinc-800 animate-in fade-in zoom-in-95 duration-300">
          <CardContent className="p-0 w-full h-full flex items-center justify-center">
            {isGenerating ? (
              <div className="flex flex-col items-center gap-4 text-violet-500 animate-pulse">
                <ImageIcon className="w-16 h-16" />
                <p className="text-zinc-400">正在创作你的杰作...</p>
              </div>
            ) : (
              <div className="relative group w-full h-full">
                <img 
                  src={currentImage!} 
                  alt="Generated" 
                  className="w-full h-auto max-h-[600px] object-contain mx-auto"
                />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button onClick={handleDownload} variant="secondary" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    下载
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
