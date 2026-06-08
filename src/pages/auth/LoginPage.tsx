import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { User, BookOpen } from 'lucide-react';
import { updateUserProgress } from '../../utils/storage';

export const LoginPage: React.FC = () => {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const { login, isLoggedIn, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      if (role === 'guru') navigate('/guru/dashboard');
      else navigate('/');
    }
  }, [isLoggedIn, role, navigate]);

  const [isRegistering, setIsRegistering] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'santri' | 'guru' | null>(null);

  const handleLogin = (roleOption: 'santri' | 'guru') => {
    if (nickname.trim().length < 2) {
      setError('Nama panggilan harus minimal 2 huruf ya!');
      return;
    }
    if (nickname.trim().length > 20) {
      setError('Nama panggilan maksimal 20 huruf saja!');
      return;
    }
    
    // Check if user exists
    const users = JSON.parse(localStorage.getItem('tpq_all_users') || '{}');
    const existingUser = users[nickname.trim()];

    if (!existingUser && !isRegistering) {
      // User doesn't exist, show registration prompt
      setIsRegistering(true);
      setSelectedRole(roleOption);
      return;
    }

    // Explicitly create/update the user in storage so it persists
    updateUserProgress(nickname.trim(), { role: roleOption });

    login(nickname.trim(), roleOption);
    if (roleOption === 'guru') navigate('/guru/dashboard');
    else navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-teal-300 to-emerald-400 flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="w-full max-w-md bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border-4 border-white/50 relative overflow-hidden"
      >
        <div className="absolute -top-10 -right-10 text-9xl opacity-10 rotate-12">🌟</div>
        
        <div className="text-center mb-8 relative z-10">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl mx-auto flex items-center justify-center text-4xl shadow-lg transform -rotate-6 mb-4">
            📖
          </div>
          <h1 className="text-3xl font-black text-slate-800 mb-2">TPQ Digital</h1>
          <p className="text-slate-600 font-medium">Belajar ngaji jadi lebih asyik!</p>
        </div>

        <div className="space-y-6 relative z-10">
          <div>
            <label className="block text-slate-700 font-bold mb-2 text-lg text-center">
              Siapa namamu? 🤔
            </label>
            <input 
              type="text" 
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Ahmad, Fatimah..."
              className="w-full text-center text-xl p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleLogin('santri');
              }}
            />
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-rose-500 text-center font-bold mt-2 text-sm">
                {error}
              </motion.p>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!isRegistering ? (
              <motion.div 
                key="login-buttons"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-2 gap-4 mt-8"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleLogin('santri')}
                  className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-2xl font-bold flex flex-col items-center gap-2 border-b-4 border-blue-700 active:border-b-0 active:translate-y-1 transition-all"
                >
                  <User className="w-8 h-8" />
                  <span>Saya Santri</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleLogin('guru')}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-2xl font-bold flex flex-col items-center gap-2 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all"
                >
                  <BookOpen className="w-8 h-8" />
                  <span>Saya Guru</span>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div 
                key="register-prompt"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-8 bg-amber-50 p-6 rounded-2xl border-2 border-amber-200 text-center"
              >
                <h3 className="text-xl font-bold text-amber-800 mb-2">Pemain Baru! 🎉</h3>
                <p className="text-amber-700 mb-6 font-medium">
                  Sepertinya kamu belum pernah masuk. Mau buat profil baru dengan nama <strong className="text-amber-900">"{nickname}"</strong> sebagai <strong className="text-amber-900 capitalize">{selectedRole}</strong>?
                </p>
                <div className="flex gap-4 justify-center">
                  <button 
                    onClick={() => setIsRegistering(false)}
                    className="px-6 py-2 rounded-xl font-bold text-amber-700 hover:bg-amber-100 transition-colors"
                  >
                    Batal
                  </button>
                  <button 
                    onClick={() => selectedRole && handleLogin(selectedRole)}
                    className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold shadow-md transform hover:scale-105 transition-all"
                  >
                    Ya, Buat Profil!
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
