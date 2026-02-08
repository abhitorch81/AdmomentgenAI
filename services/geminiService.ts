

import { GoogleGenAI, Type, GenerateContentResponse, Modality } from "@google/genai";

// Ensure process.env.API_KEY is available
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface AdMomentSuggestion {
  momentDescription: string;
  strategyReasoning: string;
  suggestedBrand: string;
  adPrompt: string;
}

export class GeminiService {
  /**
   * Complex reasoning for super prompts using Gemini 3 Pro with Thinking Mode
   */
  static async generateSuperPrompt(userGoal: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Transform this idea into a master-level AI generation prompt: ${userGoal}`,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text || "Failed to generate prompt.";
  }

  /**
   * Fast response for UI helpers
   */
  static async getQuickHint(context: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: context,
    });
    return response.text || "";
  }

  /**
   * Identifies ad moments from video content or description using Gemini 3 Pro reasoning.
   */
  static async identifyAdMoments(input: { videoBase64?: string, videoUrl?: string, description?: string }): Promise<AdMomentSuggestion[]> {
    const ai = getAI();
    
    const parts: any[] = [
      { text: `Analyze the following video content. 
      FIRST, identify 3 distinct, high-impact, emotional, or visually stunning moments from the footage.
      SECOND, for each moment, suggest a creative ad strategy including a matching brand and a cinematic 8-second video generation prompt for Veo.
      
      For each suggestion, provide:
      1. "momentDescription": A detailed description of the specific moment identified in the video.
      2. "strategyReasoning": Why this specific moment makes a great advertisement and how the brand fits.
      3. "suggestedBrand": A world-class brand that would fit this moment perfectly.
      4. "adPrompt": A cinematic 8-second video generation prompt for Veo that builds upon this moment.
      
      Return the result as a JSON array of objects with keys: "momentDescription", "strategyReasoning", "suggestedBrand", "adPrompt".` }
    ];

    if (input.videoBase64) {
      parts.push({ inlineData: { data: input.videoBase64.split(',')[1], mimeType: "video/mp4" } });
    }
    if (input.videoUrl) {
      parts.push({ text: `Video URL for context: ${input.videoUrl}` });
    }
    if (input.description) {
      parts.push({ text: `Context/Description: ${input.description}` });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              momentDescription: { type: Type.STRING },
              strategyReasoning: { type: Type.STRING },
              suggestedBrand: { type: Type.STRING },
              adPrompt: { type: Type.STRING }
            },
            required: ["momentDescription", "strategyReasoning", "suggestedBrand", "adPrompt"]
          }
        },
        tools: input.videoUrl ? [{ googleSearch: {} }] : []
      }
    });

    try {
      return JSON.parse(response.text || "[]");
    } catch (e) {
      console.error("Failed to parse ad moments", e);
      return [];
    }
  }

  /**
   * Specialized method for creating Superhero Shorts with specific camera styles.
   */
  static async generateHeroShot(heroDesc: string, style: string): Promise<string> {
    const ai = getAI();
    
    // Use Gemini 3 Flash to craft a high-density cinematic prompt
    const promptRefinement = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create an ultra-high-definition cinematic video prompt for an 8-second clip. 
      Subject: ${heroDesc}. 
      Camera Style: ${style}. 
      Instructions: Focus on dramatic lighting, epic atmosphere, and dynamic movement fitting for a YouTube Short.`,
    });

    const finalPrompt = promptRefinement.text || `${heroDesc} in ${style} style`;

    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: finalPrompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '9:16' // Vertical for Shorts
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 8000));
      operation = await ai.operations.getVideosOperation({ operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Hero shot generation failed");

    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }

  /**
   * Video Generation with Veo
   */
  static async generateAdVideo(prompt: string, aspectRatio: "16:9" | "9:16" = "16:9"): Promise<string> {
    const ai = getAI();
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: `${prompt}. Cinematic 8-second advertisement, professional lighting.`,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio
      }
    });

    // Poll for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 8000));
      operation = await ai.operations.getVideosOperation({ operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Video generation failed");

    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }

  /**
   * AI Storyboard sketching
   */
  static async generateSketch(prompt: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [{ text: `A clean storyboard sketch of: ${prompt}. Professional charcoal or ink style.` }] },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No sketch data returned");
  }

  /**
   * High-quality image generation
   */
  static async generateHighResImage(prompt: string, size: "1K" | "2K" | "4K" = "1K"): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-image-preview",
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: size
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned from Gemini 3 Pro Image");
  }

  /**
   * Edit an image using Gemini 2.5 Flash Image
   */
  static async editImage(base64Image: string, prompt: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: 'image/png',
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned from edit");
  }

  /**
   * Animate an image using Veo
   */
  static async animateImage(base64Image: string, prompt: string): Promise<string> {
    const ai = getAI();
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      image: {
        imageBytes: base64Image.split(',')[1],
        mimeType: 'image/png',
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 8000));
      operation = await ai.operations.getVideosOperation({ operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Animation failed");

    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }

  /**
   * Analyze video content using Gemini 3 Pro reasoning
   */
  static async analyzeVideo(videoBase64: string, prompt: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: videoBase64.split(',')[1],
              mimeType: 'video/mp4'
            }
          },
          { text: prompt }
        ]
      }
    });
    return response.text || "No analysis generated.";
  }
}