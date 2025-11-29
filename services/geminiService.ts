import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses Gemini 3 Pro Preview with Thinking Budget for deep candidate analysis.
 * This is for complex reasoning tasks.
 */
export const rankCandidate = async (jobDescription: string, resumeText: string) => {
  try {
    const prompt = `
      Job Description:
      ${jobDescription}

      Candidate Resume:
      ${resumeText}

      Task: Analyze this candidate's fit for the role. Provide a detailed reasoning, 
      a match score out of 100, and 3 key strengths and 3 potential weaknesses.
      Return the output as JSON.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }, // High thinking budget for deep analysis
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchScore: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["matchScore", "reasoning", "strengths", "weaknesses"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Ranking error:", error);
    throw error;
  }
};

/**
 * Uses Gemini 2.5 Flash Lite for low-latency chat interactions.
 * This simulates the candidate engagement bot.
 */
export const chatWithBot = async (history: { role: string; parts: { text: string }[] }[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: "gemini-flash-lite-latest", // Fast model for engagement
      history: history,
      config: {
        systemInstruction: "You are a helpful HR recruitment assistant for RecruitFlow. Keep answers concise and professional."
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    throw error;
  }
};

/**
 * Uses Gemini 2.5 Flash with Google Search grounding for market data.
 */
export const performMarketResearch = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find up-to-date market information for recruitment: ${query}. Provide a summary and list sources.`,
      config: {
        tools: [{ googleSearch: {} }], // Enable Search Grounding
      },
    });

    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Market research error:", error);
    throw error;
  }
};

/**
 * Uses Gemini 2.5 Flash for general text generation (Job Descriptions).
 */
export const generateJobDescription = async (title: string, keywords: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Write a professional job description for a "${title}". Include these keywords: ${keywords}. Keep it under 300 words.`,
    });
    return response.text;
  } catch (error) {
    console.error("JD Gen error:", error);
    throw error;
  }
};