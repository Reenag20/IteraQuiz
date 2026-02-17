
import React, { useState } from 'react';
import { UserStats, UserProfile, LeaderboardEntry } from '../types';

const MOCK_GLOBAL: LeaderboardEntry[] = [
  { username: 'CodeKing_99', score: 4520, avatarEmoji: '🦁' },
  { username: 'SyntaxSlayer', score: 4210, avatarEmoji: '🐺' },
  { username: 'GrammarZen', score: 3890, avatarEmoji: '🐼' },
  { username: 'Dev_Elite', score: 3550, avatarEmoji: '🦊' },
  { username: 'LogicMaster', score: 3200, avatarEmoji: '🦉' }
];

const MOCK_FRIENDS: LeaderboardEntry[] = [
  { username: 'Bestie_Dev', score: 2800, avatarEmoji: '🦄' },
  { username: 'CollegeBuddy', score: 1500, avatarEmoji: '🐶' }
];

const LeaderboardView: React.FC<{ userStats: UserStats, profile: UserProfile | null }> = ({ userStats, profile }) => {
  const [tab, setTab] = useState<'global' | 'friends'>('global');
  
  const userEntry: LeaderboardEntry = {
    username: profile?.username || 'You',
    score: userStats.totalPoints,
    avatarEmoji: '👤',
    isUser: true
  };

  const list = [...(tab === 'global' ? MOCK_GLOBAL : MOCK_FRIENDS), userEntry].sort((a, b) => b.score - a.score);

  return (
    <div className="p-6 animate-in slide-in-from-right-4 duration-500">
      <h1 className="text-2xl font-black text-gray-900 mb-6">Hall of Fame</h1>
      
      <div className="flex bg-gray-100 p-1 rounded-2xl mb-8">
        <button onClick={() => setTab('global')} className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'global' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}>Global</button>
        <button onClick={() => setTab('friends')} className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${tab === 'friends' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}>Friends</button>
      </div>

      <div className="space-y-3">
        {list.map((entry, idx) => (
          <div key={idx} className={`flex items-center p-4 rounded-3xl border transition-all ${entry.isUser ? 'bg-indigo-600 border-indigo-600 text-white scale-[1.02] shadow-xl' : 'bg-white border-gray-100 shadow-sm'}`}>
            <div className="w-8 font-black text-lg opacity-50 mr-2">{idx + 1}</div>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mr-4 ${entry.isUser ? 'bg-white/20' : 'bg-gray-100'}`}>
              {entry.avatarEmoji}
            </div>
            <div className="flex-1">
              <h4 className="font-bold tracking-tight">{entry.username}</h4>
              <p className={`text-[10px] font-medium uppercase tracking-widest ${entry.isUser ? 'text-indigo-200' : 'text-gray-400'}`}>Rank Player</p>
            </div>
            <div className="text-right">
              <div className="font-black text-lg">{entry.score}</div>
              <div className={`text-[10px] font-bold ${entry.isUser ? 'text-indigo-200' : 'text-gray-400'}`}>XP</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaderboardView;
