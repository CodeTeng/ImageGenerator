import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GenerationHistory, ImageSize } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
  prompt: string;
  optimizedPrompt: string;
  size: ImageSize;
  style: string;
  history: GenerationHistory[];
  isGenerating: boolean;
  isOptimizing: boolean;
  error: string | null;
  currentImage: string | null;

  setPrompt: (prompt: string) => void;
  setOptimizedPrompt: (prompt: string) => void;
  setSize: (size: ImageSize) => void;
  setStyle: (style: string) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setIsOptimizing: (isOptimizing: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentImage: (url: string | null) => void;
  addToHistory: (imageUrl: string) => void;
  deleteHistory: (id: string) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      prompt: '',
      optimizedPrompt: '',
      size: '1024x1024',
      style: 'Realistic',
      history: [],
      isGenerating: false,
      isOptimizing: false,
      error: null,
      currentImage: null,

      setPrompt: (prompt) => set({ prompt }),
      setOptimizedPrompt: (optimizedPrompt) => set({ optimizedPrompt }),
      setSize: (size) => set({ size }),
      setStyle: (style) => set({ style }),
      setIsGenerating: (isGenerating) => set({ isGenerating }),
      setIsOptimizing: (isOptimizing) => set({ isOptimizing }),
      setError: (error) => set({ error }),
      setCurrentImage: (currentImage) => set({ currentImage }),
      
      addToHistory: (imageUrl) => {
        const { prompt, optimizedPrompt, size, style } = get();
        const newRecord: GenerationHistory = {
          id: uuidv4(),
          prompt,
          optimizedPrompt: optimizedPrompt || undefined,
          size,
          style,
          imageUrl,
          generatedAt: Date.now(),
        };
        set((state) => ({ history: [newRecord, ...state.history] }));
      },

      deleteHistory: (id) => set((state) => ({
        history: state.history.filter((item) => item.id !== id)
      })),

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'ai-image-generator-storage',
      partialize: (state) => ({ history: state.history }), // Only persist history
    }
  )
);
