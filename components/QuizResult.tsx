import React from 'react';
import { Question, Topic } from '../types';
import { Button } from './Button';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface QuizResultProps {
  score: number;
  total: number;
  topic: Topic;
  questions: Question[];
  userAnswers: { [key: number]: number };
  onRestart: () => void;
}

export const QuizResult: React.FC<QuizResultProps> = ({ 
  score, 
  total, 
  topic, 
  onRestart 
}) => {
  const percentage = Math.round((score / total) * 100);
  
  const data = [
    { name: 'To\'g\'ri', value: score },
    { name: 'Xato', value: total - score },
  ];
  
  const COLORS = ['#4f46e5', '#334155']; // Indigo-600, Slate-700

  let message = '';
  let subMessage = '';
  
  if (percentage >= 90) {
    message = "Ajoyib Natija! 🏆";
    subMessage = "Siz bu mavzuni mukammal bilasiz!";
  } else if (percentage >= 70) {
    message = "Yaxshi Natija! 👏";
    subMessage = "Bilimingiz yaxshi, lekin yana ozroq o'rganish kerak.";
  } else {
    message = "Yana harakat qiling! 📚";
    subMessage = "Bu mavzuni qayta ko'rib chiqishni tavsiya qilamiz.";
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
        {/* Confetti/Background decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

        <h2 className="text-3xl font-bold text-white mb-2">{message}</h2>
        <p className="text-slate-400 mb-8">{subMessage}</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 items-center">
          
          {/* Chart */}
          <div className="h-48 w-full flex justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Text Stats */}
          <div className="space-y-4">
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
              <p className="text-slate-400 text-sm uppercase tracking-wider">Mavzu</p>
              <p className="text-white font-semibold truncate">{topic}</p>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                <p className="text-slate-400 text-sm uppercase tracking-wider">To'g'ri</p>
                <p className="text-2xl font-bold text-indigo-400">{score}</p>
              </div>
              <div className="flex-1 bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                <p className="text-slate-400 text-sm uppercase tracking-wider">Jami</p>
                <p className="text-2xl font-bold text-white">{total}</p>
              </div>
            </div>
          </div>
        </div>

        <Button onClick={onRestart} className="mx-auto px-12 py-4 text-lg">
          Qayta urinib ko'rish
        </Button>
      </div>
    </div>
  );
};