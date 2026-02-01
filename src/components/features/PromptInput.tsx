import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Sparkles, X, Settings2, Wand2, Square, RectangleHorizontal, RectangleVertical } from 'lucide-react';
import { optimizePrompt, generateImage } from '../../services/ai';
import { Select } from '../ui/select';
import { ImageSize } from '../../types';
import { useToast } from '../ui/toast';

const STYLES = [
  { value: 'Realistic', label: '写实' },
  { value: 'Anime', label: '动漫' },
  { value: 'Oil Painting', label: '油画' },
  { value: 'Cyberpunk', label: '赛博朋克' },
  { value: 'Watercolor', label: '水彩' },
  { value: '3D Render', label: '3D渲染' },
  { value: 'Sketch', label: '素描' },
  { value: 'Pixel Art', label: '像素风' },
  { value: 'Cinematic', label: '电影感' },
  { value: 'Abstract', label: '抽象' }
];

export const PromptInput: React.FC = () => {
  const { 
    prompt, 
    optimizedPrompt, 
    size,
    style,
    setPrompt, 
    setOptimizedPrompt, 
    setSize,
    setStyle,
    isOptimizing, 
    setIsOptimizing,
    isGenerating,
    setIsGenerating,
    setCurrentImage,
    addToHistory
  } = useAppStore();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { toast } = useToast();

  const handleOptimize = async () => {
    if (!prompt.trim()) return;
    
    setIsOptimizing(true);
    try {
      const optimized = await optimizePrompt(prompt);
      setOptimizedPrompt(optimized);
      toast('提示词优化完成', 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : '优化提示词失败', 'error');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleGenerate = async () => {
    const finalPrompt = optimizedPrompt || prompt;
    if (!finalPrompt.trim()) return;

    setIsGenerating(true);

    try {
      const urls = await generateImage(finalPrompt, size, style);
      if (urls.length > 0) {
        setCurrentImage(urls[0]);
        addToHistory(urls[0]);
        toast('图片生成成功', 'success');
      }
    } catch (err) {
      toast(err instanceof Error ? err.message : '生成图片失败', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const clearOptimized = () => {
    setOptimizedPrompt('');
  };

  const getSizeIcon = () => {
    switch (size) {
      case '1024x1024': return <Square className="w-4 h-4" />;
      case '1792x1024': return <RectangleHorizontal className="w-4 h-4" />;
      case '1024x1792': return <RectangleVertical className="w-4 h-4" />;
      default: return <Square className="w-4 h-4" />;
    }
  };

  return (
    <Card className="w-full border-zinc-800 bg-zinc-900/50">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2 text-zinc-200">
          <Sparkles className="w-5 h-5 text-violet-500" />
          输入提示词
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="prompt" className="text-zinc-400">描述你的画面</Label>
          <Textarea
            id="prompt"
            placeholder="未来的城市，飞行汽车，霓虹灯..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="h-24 resize-none bg-black border-zinc-800 focus-visible:ring-violet-500"
          />
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={`border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200 ${isSettingsOpen ? 'bg-zinc-800 text-zinc-200 border-violet-500' : 'text-zinc-400'}`}
          >
            <Settings2 className="w-4 h-4 mr-2" />
            设置
          </Button>

          <div className="flex items-center gap-2">
            <Button 
              onClick={handleOptimize} 
              disabled={!prompt.trim() || isOptimizing}
              variant="outline"
              size="sm"
              className="text-violet-400 border-violet-900/50 hover:bg-violet-900/20 hover:text-violet-300"
              isLoading={isOptimizing}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              优化提示词
            </Button>

            <Button 
              onClick={handleGenerate} 
              disabled={!prompt.trim() || isGenerating}
              size="sm"
              className="bg-violet-600 hover:bg-violet-700 text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]"
              isLoading={isGenerating}
            >
              <Wand2 className="w-4 h-4 mr-2" />
              生成图片
            </Button>
          </div>
        </div>

        {/* Embedded Settings */}
        {isSettingsOpen && (
          <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-black/40 border border-zinc-800 animate-in fade-in slide-in-from-top-2">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-zinc-400">
                尺寸
                {getSizeIcon()}
              </Label>
              <Select value={size} onChange={(e) => setSize(e.target.value as ImageSize)} className="bg-zinc-900 border-zinc-700 w-full">
                <option value="1024x1024">方形 (1:1)</option>
                <option value="1792x1024">横向 (16:9)</option>
                <option value="1024x1792">纵向 (9:16)</option>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 text-zinc-400">风格</Label>
              <Select value={style} onChange={(e) => setStyle(e.target.value)} className="bg-zinc-900 border-zinc-700 w-full">
                {STYLES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </Select>
            </div>
          </div>
        )}

        {optimizedPrompt && (
          <div className="space-y-2 bg-zinc-900/50 p-4 rounded-md border border-zinc-800 relative group">
             <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-800 text-zinc-400"
              onClick={clearOptimized}
            >
              <X className="w-4 h-4" />
            </Button>
            <Label className="text-violet-400 font-semibold">优化后的提示词</Label>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {optimizedPrompt}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
