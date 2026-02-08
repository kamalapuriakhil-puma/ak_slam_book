
import { GoogleGenAI, Type } from "@google/genai";
import { SlamEntry } from "../types";

export const analyzeEntry = async (entry: Partial<SlamEntry>): Promise<{ vibe: string, title: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze this friend's slam book entry and generate a "Friendship Vibe" summary and a funny "Personality Title".
    
    Name: ${entry.name}
    Nickname: ${entry.nickname}
    Hobby: ${entry.hobby}
    Favorite Food: ${entry.favFood}
    Best Memory: ${entry.bestMemory}
    Message: ${entry.message}
    
    Make it warm, nostalgic, and a bit playful.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vibe: {
              type: Type.STRING,
              description: "A short, heartwarming summary of their personality and our friendship (2-3 sentences).",
            },
            title: {
              type: Type.STRING,
              description: "A short, funny personality title (e.g., 'The Professional Procrastinator' or 'Chief Chaos Officer').",
            }
          },
          required: ["vibe", "title"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      vibe: "A truly wonderful friend with a heart of gold!",
      title: "The Legend"
    };
  }
};
