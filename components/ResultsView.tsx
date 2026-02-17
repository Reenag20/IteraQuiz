
import React from 'react';
import { Category } from '../types';

interface ResultsViewProps {
  score: number;
  bonus: number;
  category: Category;
  onRestart: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ score, bonus, category, onRestart }) => {
  const total = (score * 100) + bonus;

  return (
    <div className="p-6 text-center flex flex-col items-center justify-center min-h-[85vh] animate-in zoom-in-95 duration-500">
      <div className="relative mb-8">
        <div className="text-8xl mb-4 relative z-10">🏆</div>
        <div className="absolute inset-0 bg-amber-400 rounded-full blur-3xl opacity-20 scale-150 animate-pulse"></div>
      </div>
      
      <h1 className="text-4xl font-black text-gray-900 mb-2">Quest Clear!</h1>
      <p className="text-gray-400 font-bold text-sm uppercase tracking-widest mb-8">Level Up Your {category} Skills</p>

      <div className="w-full space-y-4 mb-10">
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl flex items-center justify-between">
          <div className="text-left">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Accuracy Bonus</h4>
            <p className="text-xl font-black text-indigo-600">{score * 100} XP</p>
          </div>
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
            {Math.round((score/10)*100)}%
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl flex items-center justify-between">
          <div className="text-left">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Speed Bonus</h4>
            <p className="text-xl font-black text-amber-500">{bonus} XP</p>
          </div>
          <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
            ⚡
          </div>
        </div>

        <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden">
          <h4 className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-1">Total Score</h4>
          <p className="text-5xl font-black">{total}</p>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        </div>
      </div>

      <button onClick={onRestart} className="w-full bg-gray-900 text-white font-black py-5 rounded-[2rem] shadow-xl active:scale-95 transition-all uppercase tracking-widest">
        Collect Rewards
      </button>
    </div>
  );
};

export default ResultsView;
