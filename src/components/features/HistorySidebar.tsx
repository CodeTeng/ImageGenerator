import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Clock, Trash2, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HistorySidebar: React.FC = () => {
  const { history, deleteHistory } = useAppStore();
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
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="w-5 h-5 text-zinc-400" />
            最近历史
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={() => navigate('/history')}>
            查看全部
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {history.length === 0 ? (
          <div className="text-center text-zinc-500 py-8">
            <p>暂无历史记录</p>
          </div>
        ) : (
          history.slice(0, 10).map((item) => (
            <div key={item.id} className="group relative rounded-lg overflow-hidden border border-zinc-800">
              <img 
                src={item.imageUrl} 
                alt={item.prompt} 
                className="w-full h-32 object-cover"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => handleDownload(item.imageUrl, item.id)}
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="destructive" 
                  className="h-8 w-8 rounded-full"
                  onClick={() => deleteHistory(item.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-2 bg-zinc-900 text-xs truncate text-zinc-400">
                {new Date(item.generatedAt).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};
