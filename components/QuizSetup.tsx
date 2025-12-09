import React, { useState } from 'react';
import { Topic, Difficulty, QuizConfig } from '../types';
import { Button } from './Button';

interface QuizSetupProps {
  onStart: (config: QuizConfig) => void;
  isLoading: boolean;
}

export const QuizSetup: React.FC<QuizSetupProps> = ({ onStart, isLoading }) => {
  const [topic, setTopic] = useState<Topic>(Topic.GENERAL);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.MEDIUM);
  const [questionCount, setQuestionCount] = useState<number>(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({ topic, difficulty, questionCount });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 md:p-8 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent mb-3">
          AI Bilimdon
        </h1>
        <p className="text-slate-400">
          Sun'iy intellekt fanidan bilimlaringizni sinab ko'ring.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Topic Selection */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Mavzu tanlang</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.values(Topic).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`p-4 rounded-xl text-left transition-all duration-200 border ${
                  topic === t 
                    ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10' 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty & Count */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Qiyinlik darajasi</label>
            <div className="flex gap-2 bg-slate-800 p-1 rounded-xl border border-slate-700">
              {Object.values(Difficulty).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                    difficulty === d 
                      ? 'bg-indigo-600 text-white' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Savollar soni</label>
            <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl border border-slate-700">
              <input 
                type="range" 
                min="3" 
                max="10" 
                value={questionCount} 
                onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <span className="text-xl font-bold text-indigo-400 w-8 text-center">{questionCount}</span>
            </div>
          </div>
        </div>

        <Button 
          type="submit" 
          isLoading={isLoading} 
          className="w-full py-4 text-lg"
        >
          Testni Boshlash
        </Button>
      </form>
    </div>
  );
};