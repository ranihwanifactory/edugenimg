import { GoogleGenAI } from "@google/genai";
import { MODEL_NAME } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEducationalImage = async (prompt: string, style: string): Promise<string> => {
  try {
    // Construct an educational-focused prompt
    const enhancedPrompt = `Create an educational image for students. 
    Subject: ${prompt}. 
    Art Style: ${style}. 
    Ensure the content is safe, age-appropriate, and visually clear for learning purposes.`;

    // Nano Banana (gemini-2.5-flash-image) uses generateContent, not generateImages
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          { text: enhancedPrompt }
        ]
      }
    });

    let imageUrl = '';

    // Parse the response to find the inline image data
    if (response.candidates && response.candidates.length > 0) {
      const content = response.candidates[0].content;
      if (content && content.parts) {
        for (const part of content.parts) {
          if (part.inlineData) {
            imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break; 
          }
        }
      }
    }

    if (!imageUrl) {
      throw new Error("No image data returned from the model.");
    }

    return imageUrl;

  } catch (error: any) {
    console.error("Error generating image:", error);
    throw new Error(error.message || "Failed to generate image");
  }
};