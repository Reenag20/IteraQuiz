
import React, { useState, useEffect } from 'react';
import { QuizState } from '../types';

interface QuizViewProps {
  state: QuizState;
  onFinish: (score: number, bonus: number) => void;
  onQuit: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ state, onFinish, onQuit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);
  const [totalTimeBonus, setTotalTimeBonus] = useState(500);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [showPopper, setShowPopper] = useState(false);
  
  const question = state.questions[currentIndex];
  const progress = ((currentIndex + 1) / state.questions.length) * 100;

  const handleSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedOption(index);
    setShowExplanation(true);
    
    const timeTaken = (Date.now() - questionStartTime) / 1000;
    const bonusForThisQuestion = Math.max(0, Math.floor(50 - timeTaken * 2));
    
    if (index === question.correctAnswer) {
      setCurrentScore(prev => prev + 1);
      setTotalTimeBonus(prev => prev + bonusForThisQuestion);
      setShowPopper(true);
      setTimeout(() => setShowPopper(false), 1500);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < state.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
      setQuestionStartTime(Date.now());
    } else {
      onFinish(currentScore, totalTimeBonus);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in duration-500 relative overflow-hidden">
      {/* Popper Burst Visual Effect */}
      {showPopper && (
        <div className="absolute inset-0 z-[60] pointer-events-none flex items-center justify-center">
          <div className="relative">
            {[...Array(12)].map((_, i) => (
              <div 
                key={i}
                className="absolute w-2 h-2 rounded-full animate-ping"
                style={{
                  backgroundColor: ['#4f46e5', '#f59e0b', '#10b981', '#ef4444', '#ec4899'][i % 5],
                  left: '50%',
                  top: '50%',
                  transform: `rotate(${i * 30}deg) translateY(-80px)`,
                  animation: `popper-particle 1s ease-out forwards`
                }}
              />
            ))}
            <div className="text-4xl animate-bounce">✨ AWESOME! ✨</div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes popper-particle {
          0% { transform: rotate(var(--tw-rotate)) translateY(0) scale(1); opacity: 1; }
          100% { transform: rotate(var(--tw-rotate)) translateY(-150px) scale(0); opacity: 0; }
        }
      `}</style>

      <div className="p-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={onQuit} className="text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <div className="flex-1 mx-4">
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Speed Bonus</span>
          <span className="text-xs font-black text-amber-500">+{totalTimeBonus}</span>
        </div>
      </div>

      <div className="p-6 overflow-y-auto flex-1 pb-10">
        <span className="text-xs font-bold text-indigo-500 mb-2 block tracking-widest uppercase">{state.category} • Q{currentIndex + 1}</span>
        <h2 className="text-xl font-bold text-gray-900 mb-6 leading-tight">{question.text}</h2>
        
        {question.codeSnippet && (
          <div className="bg-slate-900 rounded-2xl p-4 mb-6 font-mono text-xs text-blue-300 overflow-x-auto shadow-inner">
            <pre><code>{question.codeSnippet}</code></pre>
          </div>
        )}

        <div className="space-y-3">
          {question.options.map((option, idx) => {
            let style = 'border-gray-200 bg-white text-gray-700';
            if (showExplanation) {
              if (idx === question.correctAnswer) style = 'border-green-500 bg-green-50 text-green-700 font-bold';
              else if (idx === selectedOption) style = 'border-red-500 bg-red-50 text-red-700';
            } else if (idx === selectedOption) style = 'border-indigo-500 bg-indigo-50 text-indigo-700';

            return (
              <button key={idx} disabled={showExplanation} onClick={() => handleSelect(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all active:scale-95 ${style}`}>
                {option}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-6 p-4 rounded-2xl bg-gray-50 border border-gray-100 animate-in slide-in-from-bottom-2">
            <p className="text-xs text-gray-600 leading-relaxed italic">"{question.explanation}"</p>
          </div>
        )}
      </div>

      {showExplanation && (
        <div className="p-4 border-t border-gray-100 bg-white animate-in slide-in-from-bottom-full">
          <button onClick={nextQuestion} className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-100 active:translate-y-1 transition-all uppercase tracking-widest">
            {currentIndex === 9 ? 'Claim Rewards' : 'Next Question'}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizView;
