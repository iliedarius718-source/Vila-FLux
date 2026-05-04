import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, LogIn, ArrowLeft } from 'lucide-react';

interface AdminLoginProps {
  onLogin: (token: string) => void;
  onBack: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBack }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok) {
        onLogin(data.token);
      } else {
        setError(data.error || 'Autentificare eșuată');
      }
    } catch (err) {
      setError('Eroare de conexiune la server');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl border border-ink/5"
      >
        <button 
          onClick={onBack}
          className="flex items-center gap-2 bg-paper text-ink/60 hover:text-ink hover:bg-paper/80 px-4 py-2 rounded-xl transition-all mb-8 text-xs font-bold uppercase tracking-widest group border border-ink/5"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Înapoi la site
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-serif text-ink">Acces Administrativ</h2>
          <p className="text-ink/40 text-sm mt-2">Introduceți parola pentru a accesa panoul de control</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-ink/40">Parolă</label>
            <input 
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-paper border-none rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-gold/20 transition-all"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-xs text-center font-medium"
            >
              {error}
            </motion.p>
          )}

          <button 
            disabled={isLoading}
            type="submit"
            className="w-full bg-ink text-white py-4 rounded-xl uppercase text-[10px] font-bold tracking-widest hover:bg-gold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <LogIn size={16} />
                Autentificare
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};
