
import { GoogleGenAI, Type } from "@google/genai";
import { Category, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const questionSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      text: { type: Type.STRING, description: 'The quiz question text' },
      codeSnippet: { type: Type.STRING, description: 'Optional code snippet or database schema context' },
      options: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: 'Exactly 4 multiple choice options' 
      },
      correctAnswer: { type: Type.INTEGER, description: 'Index of the correct option (0-3)' },
      explanation: { type: Type.STRING, description: 'Short explanation of why the answer is correct' }
    },
    required: ['text', 'options', 'correctAnswer', 'explanation']
  }
};

export async function fetchQuestions(category: Category): Promise<Question[]> {
  const model = 'gemini-3-flash-preview';
  
  let prompt = "";
  if (category === 'coding') {
    prompt = "Generate 10 challenging coding questions (JavaScript, Python, Java, or C++). Include code snippets where applicable. Vary the topics: algorithms, syntax, data structures.";
  } else if (category === 'grammar') {
    prompt = "Generate 10 advanced English grammar questions. Focus on tenses, prepositions, phrasal verbs, and sentence correction.";
  } else if (category === 'sql') {
    prompt = "Generate 10 SQL query questions. Focus on SELECT, JOINs, GROUP BY, HAVING, and subqueries. Provide a small schema description in the codeSnippet part if needed.";
  } else if (category === 'aptitude') {
    prompt = "Generate 10 quantitative aptitude and logical reasoning questions. Focus on topics like percentage, profit & loss, time and work, blood relations, and number series.";
  } else if (category === 'java') {
    prompt = "Generate 10 technical Java interview questions. Focus on Core Java, JVM architecture, multithreading, collections, and streams API. Include code snippets for debugging or output prediction.";
  } else {
    prompt = "Generate 10 diverse general knowledge questions. Cover topics like history, geography, science, art, and world events. Ensure they vary in difficulty.";
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: questionSchema
      }
    });

    const rawQuestions = JSON.parse(response.text || '[]');
    return rawQuestions.map((q: any, index: number) => ({
      ...q,
      id: `${category}-${Date.now()}-${index}`,
      category
    }));
  } catch (error) {
    console.error("Error generating questions:", error);
    return [];
  }
}
