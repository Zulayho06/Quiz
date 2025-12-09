import React, { useState } from 'react';
import { Question, QuizState } from '../types';
import { Button } from './Button';

interface QuizGameProps {
  questions: Question[];
  onFinish: (score: number, answers: { [key: number]: number }) => void;
  onRestart: () => void;
}

export const QuizGame: React.FC<QuizGameProps> = ({ questions, onFinish, onRestart }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = questions[currentIdx];

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    
    setIsAnswered(true);
    setAnswers(prev => ({ ...prev, [currentIdx]: selectedOption }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Calculate final score
      let calculatedScore = 0;
      questions.forEach((q, idx) => {
        if (answers[idx] === q.correctAnswerIndex) {
          calculatedScore++;
        }
      });
      onFinish(calculatedScore, answers);
    }
  };

  const getOptionStyles = (optionIdx: number) => {
    const baseStyle = "w-full p-4 md:p-5 rounded-xl text-left border-2 transition-all duration-200 flex items-center justify-between group ";
    
    if (isAnswered) {
      if (optionIdx === currentQuestion.correctAnswerIndex) {
        return baseStyle + "bg-green-500/10 border-green-500 text-green-100";
      }
      if (optionIdx === selectedOption && selectedOption !== currentQuestion.correctAnswerIndex) {
        return baseStyle + "bg-red-500/10 border-red-500 text-red-100 opacity-75";
      }
      return baseStyle + "bg-slate-800/50 border-slate-700 text-slate-500 opacity-50";
    }

    if (selectedOption === optionIdx) {
      return baseStyle + "bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/20";
    }

    return baseStyle + "bg-slate-800/50 border-slate-700 hover:border-slate-500 hover:bg-slate-700 text-slate-200";
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 px-1">
        <button onClick={onRestart} className="text-slate-400 hover:text-white transition-colors text-sm font-medium flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Chiqish
        </button>
        <div className="bg-slate-800 rounded-full px-4 py-1.5 border border-slate-700">
          <span className="text-indigo-400 font-bold">{currentIdx + 1}</span>
          <span className="text-slate-500 mx-1">/</span>
          <span className="text-slate-400 font-medium">{questions.length}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-2 rounded-full mb-8 overflow-hidden">
        <div 
          className="bg-indigo-500 h-full transition-all duration-500 ease-out rounded-full"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-8 leading-relaxed">
          {currentQuestion.questionText}
        </h2>

        <div className="space-y-3 mb-8">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={isAnswered}
              className={getOptionStyles(idx)}
            >
              <span className="font-medium">{option}</span>
              {isAnswered && idx === currentQuestion.correctAnswerIndex && (
                <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
              {isAnswered && idx === selectedOption && idx !== currentQuestion.correctAnswerIndex && (
                 <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
               </svg>
              )}
            </button>
          ))}
        </div>

        {/* Explanation Block */}
        {isAnswered && (
          <div className="mb-8 p-4 bg-slate-900/50 rounded-xl border border-indigo-500/30">
            <h3 className="text-indigo-400 font-semibold mb-1 text-sm uppercase tracking-wide">Tushuntirish:</h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end">
          {!isAnswered ? (
            <Button 
              onClick={handleSubmitAnswer} 
              disabled={selectedOption === null}
              className="w-full md:w-auto"
            >
              Tasdiqlash
            </Button>
          ) : (
            <Button 
              onClick={handleNext}
              className="w-full md:w-auto"
            >
              {currentIdx === questions.length - 1 ? 'Natijani Ko\'rish' : 'Keyingi Savol'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};