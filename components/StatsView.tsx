
import React from 'react';
import { UserStats } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface StatsViewProps {
  stats: UserStats;
}

const StatsView: React.FC<StatsViewProps> = ({ stats }) => {
  const chartData = [
    { subject: 'Coding', A: stats.codingAccuracy, full: 100 },
    { subject: 'SQL', A: stats.sqlAccuracy || 0, full: 100 },
    { subject: 'Aptitude', A: stats.aptitudeAccuracy || 0, full: 100 },
    { subject: 'Java', A: stats.javaAccuracy || 0, full: 100 },
    { subject: 'Grammar', A: stats.grammarAccuracy, full: 100 },
    { subject: 'General', A: stats.generalAccuracy || 0, full: 100 },
  ];

  const accuracyValues = [
    stats.codingAccuracy,
    stats.grammarAccuracy,
    stats.generalAccuracy || 0,
    stats.sqlAccuracy || 0,
    stats.aptitudeAccuracy || 0,
    stats.javaAccuracy || 0
  ].filter(v => v > 0);

  const avgAccuracy = accuracyValues.length > 0 
    ? Math.round(accuracyValues.reduce((a, b) => a + b, 0) / accuracyValues.length)
    : 0;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Progress</h1>

      {/* Radar Chart */}
      <div className="bg-white rounded-3xl p-4 android-shadow border border-gray-100 mb-8 aspect-square">
        <h3 className="text-center text-sm font-bold text-gray-500 uppercase mb-2">Skill Profile</h3>
        <ResponsiveContainer width="100%" height="90%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" />
            <Radar
              name="Stats"
              dataKey="A"
              stroke="#4f46e5"
              fill="#4f46e5"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 android-shadow">
          <p className="text-gray-500 text-xs font-medium mb-1">Total Quizzes</p>
          <p className="text-2xl font-bold text-gray-900">{stats.quizzesCompleted}</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 android-shadow">
          <p className="text-gray-500 text-xs font-medium mb-1">Avg Accuracy</p>
          <p className="text-2xl font-bold text-indigo-600">
            {avgAccuracy}%
          </p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 android-shadow">
          <p className="text-gray-500 text-xs font-medium mb-1">XP Earned</p>
          <p className="text-2xl font-bold text-gray-900">{stats.totalPoints}</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 android-shadow">
          <p className="text-gray-500 text-xs font-medium mb-1">Best Streak</p>
          <p className="text-2xl font-bold text-orange-600">{stats.streak}d</p>
        </div>
      </div>
      
      <div className="mt-8 p-6 bg-indigo-50 rounded-3xl border border-indigo-100">
        <h4 className="font-bold text-indigo-900 mb-2">Career Outlook</h4>
        <p className="text-sm text-indigo-800 opacity-80 leading-relaxed">
          Your growing proficiency across technical domains like SQL, Java, and Logic makes you a prime candidate for top-tier engineering roles. Your aptitude score is a strong indicator of problem-solving speed!
        </p>
      </div>
    </div>
  );
};

export default StatsView;
