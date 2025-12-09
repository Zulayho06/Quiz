export enum Difficulty {
  EASY = 'Oson',
  MEDIUM = "O'rta",
  HARD = 'Qiyin'
}

export enum Topic {
  GENERAL = "Umumiy AI",
  ML = "Mashina O'rganish (ML)",
  DL = "Chuqur O'rganish (Deep Learning)",
  NLP = "Tabiiy Tilni Qayta Ishlash (NLP)",
  CV = "Kompyuter Ko'rish (Computer Vision)",
  ETHICS = "AI Etikasi va Kelajagi"
}

export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizConfig {
  topic: Topic;
  difficulty: Difficulty;
  questionCount: number;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  answers: { [questionIndex: number]: number }; // Maps question index to selected option index
  isFinished: boolean;
}