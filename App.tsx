
import React, { useState, useEffect } from 'react';
import { AppView, UserStats, QuizState, Category, UserProfile } from './types';
import { fetchQuestions } from './services/geminiService';
import HomeView from './components/HomeView';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';
import StatsView from './components/StatsView';
import Notification from './components/Notification';
import ProfileView from './components/ProfileView';
import LeaderboardView from './components/LeaderboardView';
import OnboardingView from './components/OnboardingView';
import LoginView from './components/LoginView';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LOGIN);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats>({
    streak: 0,
    lastPlayedDate: null,
    totalPoints: 0,
    quizzesCompleted: 0,
    codingAccuracy: 0,
    grammarAccuracy: 0,
    generalAccuracy: 0,
    sqlAccuracy: 0,
    aptitudeAccuracy: 0,
    javaAccuracy: 0,
    bestScore: 0
  });
  
  const [quizState, setQuizState] = useState<QuizState | null>(null);
  const [finalQuizResult, setFinalQuizResult] = useState<{score: number, bonus: number} | null>(null);
  const [loading, setLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  useEffect(() => {
    // Check if user has a session
    const session = localStorage.getItem('iteraquiz_session');
    if (session) {
      setIsLoggedIn(true);
      const savedStats = localStorage.getItem('iteraquiz_stats');
      const savedProfile = localStorage.getItem('iteraquiz_profile');
      if (savedStats) setStats(JSON.parse(savedStats));
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
        setView(AppView.HOME);
      } else {
        setView(AppView.ONBOARDING);
      }
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem('iteraquiz_stats', JSON.stringify(stats));
      if (profile) localStorage.setItem('iteraquiz_profile', JSON.stringify(profile));
    }
  }, [stats, profile, isLoggedIn]);

  const handleLogin = (username: string) => {
    setIsLoggedIn(true);
    localStorage.setItem('iteraquiz_session', username);
    
    const savedProfile = localStorage.getItem('iteraquiz_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
      setView(AppView.HOME);
    } else {
      setView(AppView.ONBOARDING);
    }
  };

  const startQuiz = async (category: Category) => {
    setLoading(true);
    try {
      const questions = await fetchQuestions(category);
      setQuizState({
        category,
        questions,
        currentQuestionIndex: 0,
        score: 0,
        timeBonus: 500,
        startTime: Date.now()
      });
      setView(AppView.QUIZ);
    } catch (err) {
      alert("Failed to load questions.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuizFinish = (correctCount: number, timeBonus: number) => {
    const totalScore = (correctCount * 100) + timeBonus;
    const today = new Date().toDateString();
    const accuracy = (correctCount / 10) * 100;
    
    setStats(prev => {
      let newStreak = prev.streak;
      if (prev.lastPlayedDate !== today) {
        newStreak = (prev.lastPlayedDate === new Date(Date.now() - 86400000).toDateString()) ? prev.streak + 1 : 1;
      }

      const updateAccuracy = (current: number, newAcc: number) => current === 0 ? newAcc : (current + newAcc) / 2;

      return {
        ...prev,
        streak: newStreak,
        lastPlayedDate: today,
        totalPoints: prev.totalPoints + totalScore,
        quizzesCompleted: prev.quizzesCompleted + 1,
        bestScore: Math.max(prev.bestScore, totalScore),
        codingAccuracy: quizState?.category === 'coding' ? updateAccuracy(prev.codingAccuracy, accuracy) : prev.codingAccuracy,
        grammarAccuracy: quizState?.category === 'grammar' ? updateAccuracy(prev.grammarAccuracy, accuracy) : prev.grammarAccuracy,
        generalAccuracy: quizState?.category === 'general' ? updateAccuracy(prev.generalAccuracy, accuracy) : prev.generalAccuracy,
        sqlAccuracy: quizState?.category === 'sql' ? updateAccuracy(prev.sqlAccuracy, accuracy) : prev.sqlAccuracy,
        aptitudeAccuracy: quizState?.category === 'aptitude' ? updateAccuracy(prev.aptitudeAccuracy, accuracy) : prev.aptitudeAccuracy,
        javaAccuracy: quizState?.category === 'java' ? updateAccuracy(prev.javaAccuracy, accuracy) : prev.javaAccuracy,
      };
    });

    setFinalQuizResult({ score: correctCount, bonus: timeBonus });
    setView(AppView.RESULTS);
  };

  if (view === AppView.LOGIN) {
    return <LoginView onLogin={handleLogin} />;
  }

  if (view === AppView.ONBOARDING) {
    return <OnboardingView onComplete={(p) => { setProfile(p); setView(AppView.HOME); }} />;
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative flex flex-col shadow-2xl overflow-hidden border-x border-gray-200">
      {showNotification && (
        <Notification message={notificationMsg} onClose={() => setShowNotification(false)} />
      )}

      <main className="flex-1 pb-20 overflow-y-auto">
        {view === AppView.HOME && <HomeView stats={stats} profile={profile} onStartQuiz={startQuiz} loading={loading} />}
        {view === AppView.QUIZ && quizState && <QuizView state={quizState} onFinish={handleQuizFinish} onQuit={() => setView(AppView.HOME)} />}
        {view === AppView.RESULTS && finalQuizResult && <ResultsView score={finalQuizResult.score} bonus={finalQuizResult.bonus} category={quizState?.category || 'coding'} onRestart={() => setView(AppView.HOME)} />}
        {view === AppView.STATS && <StatsView stats={stats} />}
        {view === AppView.LEADERBOARD && <LeaderboardView userStats={stats} profile={profile} />}
        {view === AppView.PROFILE && <ProfileView profile={profile} setProfile={setProfile} stats={stats} />}
      </main>

      <nav className="fixed bottom-0 max-w-md w-full bg-white/80 backdrop-blur-md border-t border-gray-100 flex justify-around items-center py-3 z-50">
        {[
          { v: AppView.HOME, icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', label: 'Home' },
          { v: AppView.LEADERBOARD, icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', label: 'Ranks' },
          { v: AppView.STATS, icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10', label: 'Stats' },
          { v: AppView.PROFILE, icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', label: 'Profile' }
        ].map(item => (
          <button key={item.v} onClick={() => setView(item.v)} className={`flex flex-col items-center gap-1 transition-all ${view === item.v ? 'text-indigo-600 scale-110' : 'text-gray-400'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
