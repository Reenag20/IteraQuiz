
import React from 'react';
import { UserStats, Category, UserProfile } from '../types';

interface HomeViewProps {
  stats: UserStats;
  profile: UserProfile | null;
  onStartQuiz: (cat: Category) => void;
  loading: boolean;
}

const HomeView: React.FC<HomeViewProps> = ({ stats, profile, onStartQuiz, loading }) => {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hi, {profile?.username || 'Explorer'}!</h1>
          <p className="text-gray-500 text-sm">Ready for your daily quest?</p>
        </div>
        <div className="flex items-center bg-orange-100 px-3 py-1.5 rounded-full border border-orange-200">
          <span className="text-xl mr-1 streak-flame">🔥</span>
          <span className="font-bold text-orange-700">{stats.streak}</span>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-indigo-600 rounded-3xl p-6 text-white mb-8 android-shadow border-4 border-indigo-400">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-indigo-100 text-xs font-medium uppercase tracking-wider">Level {Math.floor(stats.totalPoints / 1000) + 1} Warrior</p>
            <h2 className="text-2xl font-bold">{stats.totalPoints} XP</h2>
          </div>
          <div className="bg-white/20 p-2 rounded-xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        <div className="w-full bg-indigo-800 rounded-full h-2 mb-2">
          <div 
            className="bg-indigo-300 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${(stats.totalPoints % 1000) / 10}%` }}
          />
        </div>
        <p className="text-xs text-indigo-100">{1000 - (stats.totalPoints % 1000)} XP to next level</p>
      </div>

      {/* Daily Challenges */}
      <h3 className="text-lg font-bold text-gray-800 mb-4">Available Quests</h3>
      
      <div className="space-y-4">
        {/* Java Interview Challenge */}
        <div 
          onClick={() => !loading && onStartQuiz('java')}
          className="group bg-gradient-to-r from-orange-500 to-red-600 p-5 rounded-3xl text-white transition-all cursor-pointer android-shadow flex items-center border border-orange-400"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
             <span className="text-2xl font-black">J</span>
          </div>
          <div className="flex-1">
            <h4 className="font-bold">Java Interview</h4>
            <p className="text-xs text-orange-100">Technical Preparation • 10 Qs</p>
          </div>
          <div className="text-white/60">
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </div>

        {/* Aptitude Challenge */}
        <div 
          onClick={() => !loading && onStartQuiz('aptitude')}
          className="group bg-white p-5 rounded-3xl border border-gray-200 hover:border-blue-500 transition-all cursor-pointer android-shadow flex items-center"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">Logical Aptitude</h4>
            <p className="text-xs text-gray-500">Reasoning & Math • 10 Qs</p>
          </div>
          <div className="text-gray-400">
            {loading ? (
              <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </div>

        {/* Coding Challenge */}
        <div 
          onClick={() => !loading && onStartQuiz('coding')}
          className="group bg-white p-5 rounded-3xl border border-gray-200 hover:border-indigo-500 transition-all cursor-pointer android-shadow flex items-center"
        >
          <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">Coding Logic</h4>
            <p className="text-xs text-gray-500">Algorithms & Syntax • 10 Qs</p>
          </div>
          <div className="text-gray-400">
            {loading ? (
              <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </div>

        {/* SQL Challenge */}
        <div 
          onClick={() => !loading && onStartQuiz('sql')}
          className="group bg-white p-5 rounded-3xl border border-gray-200 hover:border-emerald-500 transition-all cursor-pointer android-shadow flex items-center"
        >
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 1.105 1.791 2 4 2s4-.895 4-2V7M4 7c0 1.105 1.791 2 4 2s4-.895 4-2M4 7c0-1.105 1.791-2 4-2s4 .895 4 2m0 5c0 1.105 1.791 2 4 2s4-.895 4-2V7m-4 5V7m4 5V7m-4 5c0 1.105 1.791 2 4 2s4-.895 4-2" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">SQL Database</h4>
            <p className="text-xs text-gray-500">Queries & Joins • 10 Qs</p>
          </div>
          <div className="text-gray-400">
            {loading ? (
              <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </div>

        {/* Grammar Challenge */}
        <div 
          onClick={() => !loading && onStartQuiz('grammar')}
          className="group bg-white p-5 rounded-3xl border border-gray-200 hover:border-purple-500 transition-all cursor-pointer android-shadow flex items-center"
        >
          <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5a18.022 18.022 0 01-3.827-5.802M12 9a14.12 14.12 0 01-2.91 5.5m6.91 1.5c-2.036 0-3.684-1.252-3.684-2.796h3.684v2.796z" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">Grammar Mastery</h4>
            <p className="text-xs text-gray-500">English Proficiency • 10 Qs</p>
          </div>
          <div className="text-gray-400">
            {loading ? (
              <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </div>

        {/* General Knowledge Challenge */}
        <div 
          onClick={() => !loading && onStartQuiz('general')}
          className="group bg-white p-5 rounded-3xl border border-gray-200 hover:border-amber-500 transition-all cursor-pointer android-shadow flex items-center"
        >
          <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">General Wisdom</h4>
            <p className="text-xs text-gray-500">World & Science • 10 Qs</p>
          </div>
          <div className="text-gray-400">
            {loading ? (
              <div className="w-5 h-5 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* Daily Motivation */}
      <div className="mt-8 bg-amber-50 rounded-2xl p-4 border border-amber-100 flex gap-3">
        <span className="text-xl">💡</span>
        <p className="text-sm text-amber-800 italic">"The best preparation for tomorrow is doing your best today."</p>
      </div>
    </div>
  );
};

export default HomeView;
