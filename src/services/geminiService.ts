import { GoogleGenAI, Type } from "@google/genai";

export async function generateGardenImage(
  prompt: string,
  style: string,
  base64Image: string,
  mimeType: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY! });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-image-preview',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
        {
          text: `Transform this garden into a ${style} style garden with the following wishes: ${prompt}. Return only the image.`,
        },
      ],
    },
    config: {
      systemInstruction: "You are a professional landscape architect and image generation model. Return ONLY the generated image. Do not include any text, descriptions, or conversational filler. Ensure the generated garden design is realistic, feasible in real-world conditions, and maintains the architectural integrity of the original garden. Avoid fantastical, surreal, or exaggerated elements. When asked for a French garden style, aim for a balanced, subtle, and elegant interpretation. Focus on refined, well-maintained greenery that complements the existing space rather than overwhelming it. Use clean lines, thoughtful spacing, and understated elegance instead of dense, complex, or overly massive structures.",
      imageConfig: {
        aspectRatio: "16:9",
        imageSize: "1K"
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:${mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
}

export async function getPlantAdvice(style: string, wishes: string, language: string): Promise<{ plants: string[], advice: string[] }> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY! });
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: `Suggest 5 plants and 5 tips for a ${style} style garden with these wishes: ${wishes}. Return as a JSON object with 'plants' and 'advice' arrays. IMPORTANT: Return the content in ${language === 'pl' ? 'Polish' : 'English'}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          plants: { type: Type.ARRAY, items: { type: Type.STRING } },
          advice: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["plants", "advice"],
      },
    },
  });
  return JSON.parse(response.text || '{"plants": [], "advice": []}');
}
