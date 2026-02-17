
import React, { useState } from 'react';

interface LoginViewProps {
  onLogin: (username: string) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Please fill in all fields.");
      return;
    }
    // Simple mock authentication
    onLogin(username);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 animate-in fade-in duration-700">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">🚀</div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter">IteraQuiz</h1>
          <p className="text-gray-500 font-medium">"The best preparation for tomorrow is doing your best today"</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-gray-100">
          <h2 className="text-xl font-black text-gray-800 mb-6">{isRegistering ? 'Create Account' : 'Welcome Back'}</h2>
          
          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 ml-1">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full bg-gray-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl p-4 font-bold text-gray-900 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 ml-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl p-4 font-bold text-gray-900 outline-none transition-all"
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-100 active:translate-y-1 transition-all uppercase tracking-widest mb-4">
            {isRegistering ? 'Register' : 'Login'}
          </button>

          <p className="text-center text-xs text-gray-400 font-medium">
            {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              type="button"
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-indigo-600 font-black hover:underline"
            >
              {isRegistering ? 'Log In' : 'Sign Up'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginView;
