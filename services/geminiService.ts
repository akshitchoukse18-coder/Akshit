import { GoogleGenAI } from "@google/genai";
import { ExamStats, TopicPerformance } from "../types";

export const generateStrategyAdvice = async (
  stats: ExamStats,
  topics: TopicPerformance[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const criticalTopics = topics
    .filter((t) => t.quadrant === "Critical")
    .map((t) => t.topic)
    .join(", ");
  
  const sillyMistakes = stats.sillyMistakes;
  const score = stats.totalScore;

  const prompt = `
    You are an expert IPMAT exam coach. Analyze the following student performance:
    Total Score: ${score}
    Accuracy: ${stats.accuracy.toFixed(1)}%
    Silly Mistakes (Easy questions wrong): ${sillyMistakes}
    
    CRITICAL WEAKNESSES (High Exam Weightage, Low Accuracy): ${criticalTopics}

    Provide a concise, strategic 3-step action plan to improve their score.
    Focus on:
    1. How to fix the critical topics (specific math/verbal advice).
    2. Dealing with silly mistakes if any.
    3. Time management based on the exam format.
    
    Keep the tone encouraging but strict. Format with Markdown.
  `;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Could not generate advice.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Failed to contact AI Coach.");
  }
};
