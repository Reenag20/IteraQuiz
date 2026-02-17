
export type Category = 'coding' | 'grammar' | 'general' | 'sql' | 'aptitude' | 'java';

export interface Avatar {
  id: string;
  emoji: string;
  label: string;
  unlocked: boolean;
  unlockCriteria: string;
}

export interface UserProfile {
  username: string;
  avatarId: string;
  unlockedAvatars: string[];
}

export interface Question {
  id: string;
  category: Category;
  text: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserStats {
  streak: number;
  lastPlayedDate: string | null;
  totalPoints: number;
  quizzesCompleted: number;
  codingAccuracy: number;
  grammarAccuracy: number;
  generalAccuracy: number;
  sqlAccuracy: number;
  aptitudeAccuracy: number;
  javaAccuracy: number;
  bestScore: number;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  timeBonus: number;
  startTime: number;
  questions: Question[];
  category: Category;
}

export interface LeaderboardEntry {
  username: string;
  score: number;
  avatarEmoji: string;
  isUser?: boolean;
}

export enum AppView {
  LOGIN = 'LOGIN',
  ONBOARDING = 'ONBOARDING',
  HOME = 'HOME',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS',
  STATS = 'STATS',
  LEADERBOARD = 'LEADERBOARD',
  PROFILE = 'PROFILE'
}
