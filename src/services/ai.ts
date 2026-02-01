import { ImageSize } from '../types';

const API_KEY = import.meta.env.VITE_ZHIPU_API_KEY;
const BASE_URL = 'https://open.bigmodel.cn/api/paas/v4';

if (!API_KEY) {
  console.warn('VITE_ZHIPU_API_KEY is not set. AI features will not work.');
}

export const generateImage = async (prompt: string, size: ImageSize, style?: string): Promise<string[]> => {
  if (!API_KEY) throw new Error('API Key not configured');

  const fullPrompt = style ? `${style} style. ${prompt}` : prompt;

  try {
    const response = await fetch(`${BASE_URL}/images/generations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'cogview-3',
        prompt: fullPrompt,
        size: size
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to generate image');
    }

    const data = await response.json();
    return data.data.map((item: { url: string }) => item.url);
  } catch (error) {
    console.error('Error generating image:', error);
    throw error;
  }
};

export const optimizePrompt = async (simplePrompt: string): Promise<string> => {
  if (!API_KEY) throw new Error('API Key not configured');

  try {
    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'glm-4',
        messages: [
          {
            role: 'system',
            content: 'You are a professional prompt engineer. Your goal is to optimize the user\'s prompt for AI image generation. \n\nCRITICAL LANGUAGE RULE:\n- If the user\'s input is in Chinese, your ENTIRE output MUST be in Chinese.\n- If the user\'s input is in English, your ENTIRE output MUST be in English.\n\nInstructions:\n1. Expand the simple description into a detailed, high-quality prompt.\n2. Focus on visual details, lighting, composition, style, and mood.\n3. Do not add any conversational text, explanations, or prefixes. Output ONLY the optimized prompt string.'
          },
          {
            role: 'user',
            content: `Optimize this prompt for image generation: ${simplePrompt}`
          }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to optimize prompt');
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error optimizing prompt:', error);
    // Fallback to original prompt if optimization fails
    return simplePrompt;
  }
};
