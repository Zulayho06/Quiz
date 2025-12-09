import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Topic, Difficulty, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the schema for the quiz response
const quizSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      questionText: {
        type: Type.STRING,
        description: "Savol matni (O'zbek tilida)",
      },
      options: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "4 ta javob varianti (O'zbek tilida)",
      },
      correctAnswerIndex: {
        type: Type.INTEGER,
        description: "To'g'ri javob indeksi (0-3 oraliqda)",
      },
      explanation: {
        type: Type.STRING,
        description: "Nima uchun bu javob to'g'ri ekanligi haqida qisqacha tushuntirish (O'zbek tilida)",
      },
    },
    required: ["questionText", "options", "correctAnswerIndex", "explanation"],
  },
};

export const generateQuizQuestions = async (
  topic: Topic,
  difficulty: Difficulty,
  count: number = 5
): Promise<Question[]> => {
  const prompt = `
    Sen oliy ta'lim muassasasi uchun Sun'iy Intellekt (Artificial Intelligence) fani o'qituvchisisan.
    Mavzu: ${topic}
    Qiyinlik darajasi: ${difficulty}
    Savollar soni: ${count}
    
    Iltimos, talabalar uchun ${count} ta test savolini tuzib ber. 
    Savollar o'zbek tilida, aniq va akademik uslubda bo'lishi kerak.
    Har bir savolga 4 ta variant bergin.
    Faqat JSON formatida qaytar.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
        temperature: 0.7, 
      },
    });

    const rawData = response.text;
    if (!rawData) {
      throw new Error("Gemini javob qaytarmadi.");
    }

    const parsedData = JSON.parse(rawData);
    
    // Add IDs to questions
    const questions: Question[] = parsedData.map((q: any, index: number) => ({
      ...q,
      id: `q-${Date.now()}-${index}`,
    }));

    return questions;
  } catch (error) {
    console.error("Quiz generatsiya qilishda xatolik:", error);
    throw error;
  }
};