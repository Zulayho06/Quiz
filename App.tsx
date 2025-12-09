import React, { useState } from 'react';
import { QuizSetup } from './components/QuizSetup';
import { QuizGame } from './components/QuizGame';
import { QuizResult } from './components/QuizResult';
import { QuizConfig, Question, QuizState } from './types';
import { generateQuizQuestions } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<'setup' | 'game' | 'result'>('setup');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Game State
  const [config, setConfig] = useState<QuizConfig | null>(null);
  const [gameState, setGameState] = useState<QuizState>({
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    answers: {},
    isFinished: false,
  });

  const handleStartQuiz = async (quizConfig: QuizConfig) => {
    setIsLoading(true);
    setError(null);
    setConfig(quizConfig);

    try {
      const questions = await generateQuizQuestions(
        quizConfig.topic,
        quizConfig.difficulty,
        quizConfig.questionCount
      );

      setGameState({
        questions,
        currentQuestionIndex: 0,
        score: 0,
        answers: {},
        isFinished: false,
      });
      setView('game');
    } catch (err) {
      setError("Savollarni yuklashda xatolik yuz berdi. Iltimos qayta urinib ko'ring yoki API kalitini tekshiring.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishQuiz = (score: number, answers: { [key: number]: number }) => {
    setGameState(prev => ({
      ...prev,
      score,
      answers,
      isFinished: true
    }));
    setView('result');
  };

  const handleRestart = () => {
    setView('setup');
    setGameState({
      questions: [],
      currentQuestionIndex: 0,
      score: 0,
      answers: {},
      isFinished: false,
    });
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] text-slate-100 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-xl">AI</div>
            <span className="font-bold text-xl tracking-tight">Ustoz</span>
          </div>
          <div className="text-xs md:text-sm text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            Powered by Gemini 2.5
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-6 w-full max-w-5xl mx-auto">
        
        {error && (
          <div className="w-full max-w-lg mb-6 p-4 bg-red-500/10 border border-red-500/50 text-red-200 rounded-xl flex items-center gap-3">
             <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {view === 'setup' && (
          <QuizSetup onStart={handleStartQuiz} isLoading={isLoading} />
        )}

        {view === 'game' && gameState.questions.length > 0 && (
          <QuizGame 
            questions={gameState.questions}
            onFinish={handleFinishQuiz}
            onRestart={handleRestart}
          />
        )}

        {view === 'result' && config && (
          <QuizResult 
            score={gameState.score}
            total={gameState.questions.length}
            topic={config.topic}
            questions={gameState.questions}
            userAnswers={gameState.answers}
            onRestart={handleRestart}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} AI Ustoz. O'zbekiston ta'limi uchun maxsus.</p>
      </footer>
    </div>
  );
};

export default App;