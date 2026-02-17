
import React, { useState } from 'react';
import { UserProfile, UserStats, Avatar } from '../types';

const AVATARS: Avatar[] = [
  { id: '1', emoji: '🤓', label: 'Student', unlocked: true, unlockCriteria: 'Default' },
  { id: '2', emoji: '🚀', label: 'Astronaut', unlocked: true, unlockCriteria: 'Default' },
  { id: '3', emoji: '🧙', label: 'Wizard', unlocked: false, unlockCriteria: 'Best Score > 1000' },
  { id: '4', emoji: '🤖', label: 'Robot', unlocked: false, unlockCriteria: '5 Day Streak' },
  { id: '5', emoji: '👑', label: 'Oracle', unlocked: false, unlockCriteria: '10,000 Total XP' },
  { id: '6', emoji: '🐉', label: 'Dragon', unlocked: false, unlockCriteria: '50 Quizzes' },
];

interface ProfileViewProps {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  stats: UserStats;
}

const ProfileView: React.FC<ProfileViewProps> = ({ profile, setProfile, stats }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newUsername, setNewUsername] = useState(profile?.username || '');

  if (!profile) return null;

  const currentAvatar = AVATARS.find(a => a.id === profile.avatarId) || AVATARS[0];

  const handleAvatarSelect = (id: string, isUnlocked: boolean) => {
    if (!isUnlocked) return;
    setProfile({ ...profile, avatarId: id });
  };

  const handleSaveProfile = () => {
    if (newUsername.trim().length < 3) {
      alert("Username must be at least 3 characters!");
      return;
    }
    setProfile({ ...profile, username: newUsername.trim() });
    setIsEditing(false);
  };

  const isUnlocked = (avatar: Avatar) => {
    if (avatar.unlocked) return true;
    if (avatar.id === '3' && stats.bestScore > 1000) return true;
    if (avatar.id === '4' && stats.streak >= 5) return true;
    if (avatar.id === '5' && stats.totalPoints >= 10000) return true;
    if (avatar.id === '6' && stats.quizzesCompleted >= 50) return true;
    return false;
  };

  return (
    <div className="p-6 pb-24">
      <div className="flex flex-col items-center mb-10">
        <div className="relative group">
          <div className="w-24 h-24 bg-indigo-100 rounded-[2.5rem] flex items-center justify-center text-5xl mb-4 shadow-lg ring-4 ring-indigo-50 transition-transform group-hover:scale-105">
            {currentAvatar.emoji}
          </div>
          <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-full shadow-md border border-gray-100 text-indigo-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {isEditing ? (
          <div className="w-full max-w-[200px] flex flex-col items-center gap-2 mt-2">
            <input
              type="text"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              className="w-full text-center font-black text-xl border-b-2 border-indigo-600 outline-none bg-transparent py-1"
              autoFocus
            />
            <div className="flex gap-2">
              <button 
                onClick={handleSaveProfile}
                className="bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold shadow-md active:scale-95"
              >
                Save
              </button>
              <button 
                onClick={() => { setIsEditing(false); setNewUsername(profile.username); }}
                className="bg-gray-200 text-gray-600 px-4 py-1 rounded-full text-xs font-bold active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mt-2">
              <h2 className="text-2xl font-black text-gray-900">{profile.username}</h2>
              <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-indigo-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>
            <p className="text-indigo-600 font-bold text-xs uppercase tracking-widest mt-1">Level {Math.floor(stats.totalPoints / 1000) + 1} Champion</p>
          </div>
        )}
      </div>

      <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Your Collection</h3>
      
      <div className="grid grid-cols-3 gap-4">
        {AVATARS.map(avatar => {
          const unlocked = isUnlocked(avatar);
          const active = profile.avatarId === avatar.id;
          
          return (
            <button 
              key={avatar.id} 
              onClick={() => handleAvatarSelect(avatar.id, unlocked)}
              disabled={!unlocked}
              className={`relative flex flex-col items-center p-4 rounded-3xl border-2 transition-all ${unlocked ? (active ? 'border-indigo-600 bg-indigo-50 scale-105 shadow-md' : 'border-gray-100 bg-white hover:border-indigo-200') : 'border-gray-100 bg-gray-50 opacity-60'}`}
            >
              <span className={`text-3xl mb-1 ${!unlocked ? 'grayscale' : ''}`}>{avatar.emoji}</span>
              <span className="text-[10px] font-bold text-gray-500 whitespace-nowrap">{unlocked ? avatar.label : 'Locked'}</span>
              {!unlocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/5 rounded-3xl">
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
              {!unlocked && (
                <div className="absolute -bottom-1 w-full text-center px-1">
                  <div className="bg-gray-800 text-white text-[7px] py-0.5 rounded px-1 hidden group-hover:block">
                    {avatar.unlockCriteria}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-12 bg-gray-900 text-white p-6 rounded-[2rem] shadow-2xl relative overflow-hidden">
        <h4 className="font-black mb-1">Quest Log</h4>
        <p className="text-xs text-gray-400 leading-tight">Complete challenges to earn rare badges.</p>
        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${stats.bestScore >= 500 ? 'bg-green-500' : 'bg-gray-600'}`}></div>
            <span className={`text-xs font-medium ${stats.bestScore >= 500 ? 'text-white' : 'text-gray-500'}`}>Earn 500 XP in one sitting</span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${stats.streak >= 3 ? 'bg-green-500' : 'bg-gray-600'}`}></div>
            <span className={`text-xs font-medium ${stats.streak >= 3 ? 'text-white' : 'text-gray-500'}`}>Maintain a 3-day streak</span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${stats.quizzesCompleted >= 10 ? 'bg-green-500' : 'bg-gray-600'}`}></div>
            <span className={`text-xs font-medium ${stats.quizzesCompleted >= 10 ? 'text-white' : 'text-gray-500'}`}>Complete 10 total quizzes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
