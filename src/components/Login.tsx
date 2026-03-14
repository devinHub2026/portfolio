import { useState } from 'react';
import { useAuthStore } from '../authStore';
import { motion } from 'framer-motion';
import { LockKeyhole } from 'lucide-react';

export const Login = () => {
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState(false);
  const { login } = useAuthStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(pwd)) {
      setError(true);
      setPwd('');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white px-4 selection:bg-emerald-500 selection:text-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-sm w-full bg-[#111] p-10 rounded-2xl border border-gray-800 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-6 border border-gray-800">
            <LockKeyhole size={24} className="text-emerald-500" />
          </div>
          <h2 className="text-2xl font-light tracking-wider mb-2 uppercase">Portfolio Access</h2>
          <p className="text-gray-500 text-sm text-center">请输入访问口令以查看作品集 / Enter passcode to access</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="password"
              value={pwd}
              onChange={(e) => {
                setPwd(e.target.value);
                setError(false);
              }}
              placeholder="••••••"
              className={`w-full bg-[#0a0a0a] border ${error ? 'border-red-500' : 'border-gray-800 focus:border-emerald-500'} rounded-xl px-4 py-4 text-center tracking-widest text-lg outline-none transition-colors`}
              autoFocus
            />
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs text-center mt-3">
                口令错误 / Incorrect Passcode
              </motion.p>
            )}
          </div>
          <button 
            type="submit"
            className="w-full bg-white text-black font-medium rounded-xl px-4 py-4 hover:bg-gray-200 transition-colors uppercase tracking-widest text-sm"
          >
            解锁 / Unlock
          </button>
        </form>
      </motion.div>
    </div>
  );
};
