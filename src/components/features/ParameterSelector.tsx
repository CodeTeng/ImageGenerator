import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Select } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Settings2, Square, RectangleHorizontal, RectangleVertical } from 'lucide-react';
import { ImageSize } from '../../types';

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

export const ParameterSelector: React.FC = () => {
  const { size, style, setSize, setStyle } = useAppStore();

  const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSize(e.target.value as ImageSize);
  };

  const handleStyleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStyle(e.target.value);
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
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-zinc-400" />
          设置
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            尺寸
            {getSizeIcon()}
          </Label>
          <Select value={size} onChange={handleSizeChange}>
            <option value="1024x1024">方形 (1:1)</option>
            <option value="1792x1024">横向 (16:9)</option>
            <option value="1024x1792">纵向 (9:16)</option>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>风格</Label>
          <Select value={style} onChange={handleStyleChange}>
            {STYLES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};
