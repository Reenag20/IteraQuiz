
import React, { useState } from 'react';
import { UserProfile } from '../types';

const OnboardingView: React.FC<{ onComplete: (p: UserProfile) => void }> = ({ onComplete }) => {
  const [username, setUsername] = useState('');
  const [avatarId, setAvatarId] = useState('1');

  const avatars = [
    { id: '1', emoji: '🤓' },
    { id: '2', emoji: '🚀' },
    { id: '3', emoji: '🐱' },
    { id: '4', emoji: '👻' }
  ];

  const handleStart = () => {
    if (username.trim().length < 3) {
      alert("Username must be at least 3 characters!");
      return;
    }
    onComplete({
      username: username.trim(),
      avatarId,
      unlockedAvatars: ['1', '2']
    });
  };

  return (
    <div className="min-h-screen bg-indigo-600 flex flex-col items-center justify-center p-8 text-center">
      <div className="mb-8">
        <div className="text-7xl mb-4 animate-bounce">🎓</div>
        <h1 className="text-4xl font-black text-white tracking-tighter">IteraQuiz</h1>
        <p className="text-indigo-200 font-medium italic">"The best preparation for tomorrow is doing your best today"</p>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-700">
        <label className="block text-left text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Create Username</label>
        <input 
          type="text" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="e.g. CodeWizard"
          className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 mb-6 font-bold text-gray-900 focus:border-indigo-500 outline-none transition-all"
        />

        <label className="block text-left text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Select Starting Avatar</label>
        <div className="grid grid-cols-4 gap-3 mb-8">
          {avatars.map(a => (
            <button key={a.id} onClick={() => setAvatarId(a.id)}
              className={`h-14 rounded-2xl text-2xl flex items-center justify-center transition-all ${avatarId === a.id ? 'bg-indigo-600 scale-110 shadow-lg' : 'bg-gray-100 hover:bg-gray-200'}`}>
              {a.emoji}
            </button>
          ))}
        </div>

        <button onClick={handleStart} className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-100 active:translate-y-1 transition-all uppercase tracking-widest">
          Enter The Arena
        </button>
      </div>
    </div>
  );
};

export default OnboardingView;
