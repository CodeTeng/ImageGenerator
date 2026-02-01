export interface GenerationHistory {
  id: string;
  prompt: string;
  optimizedPrompt?: string;
  size: '1024x1024' | '1792x1024' | '1024x1792';
  style: string;
  imageUrl: string;
  generatedAt: number;
}

export type ImageSize = '1024x1024' | '1792x1024' | '1024x1792';

export interface GenerateImageParams {
  prompt: string;
  size: ImageSize;
  style?: string;
}
