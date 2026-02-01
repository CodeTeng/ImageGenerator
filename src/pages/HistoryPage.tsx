import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Trash2, Download, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HistoryPage: React.FC = () => {
  const { history, deleteHistory, clearHistory } = useAppStore();
  const navigate = useNavigate();

  const handleDownload = async (imageUrl: string, id: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `history-${id}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('Failed to download image:', err);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回
          </Button>
          <div>
            <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400" style={{ fontFamily: '"Cinzel", serif' }}>
              时光画廊
            </h1>
            <p className="text-zinc-500 mt-1">珍藏你的每一个灵感瞬间</p>
          </div>
        </div>
        {history.length > 0 && (
          <Button variant="destructive" onClick={clearHistory}>
            <Trash2 className="w-4 h-4 mr-2" />
            清空全部
          </Button>
        )}
      </header>

      {history.length === 0 ? (
        <div className="text-center py-20 text-zinc-500">
          <Calendar className="w-16 h-16 mx-auto mb-4 opacity-20" />
          <h2 className="text-xl font-semibold mb-2">暂无历史记录</h2>
          <p>开始生成图片，记录将显示在这里</p>
          <Button className="mt-6" onClick={() => navigate('/')}>
            开始创作
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {history.map((item) => (
            <Card key={item.id} className="overflow-hidden group">
              <div className="relative aspect-square">
                <img 
                  src={item.imageUrl} 
                  alt={item.prompt} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button 
                    size="icon" 
                    variant="secondary" 
                    className="h-10 w-10 rounded-full"
                    onClick={() => handleDownload(item.imageUrl, item.id)}
                  >
                    <Download className="w-5 h-5" />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="destructive" 
                    className="h-10 w-10 rounded-full"
                    onClick={() => deleteHistory(item.id)}
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm font-medium truncate mb-1">{item.prompt}</p>
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>{item.size} • {item.style}</span>
                  <span>{new Date(item.generatedAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
