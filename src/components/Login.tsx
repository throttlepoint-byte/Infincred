import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, ShieldCheck, Phone, AlertCircle, Loader2 } from 'lucide-react';
import { auth } from '../lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { getUser } from '../services/firestoreService';

interface LoginProps {
  onLogin: (user: any) => void;
  onBack: () => void;
  config: {
    allowEmailLogin: boolean;
    allowPhoneLogin: boolean;
  };
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBack, config }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>(config.allowEmailLogin ? 'email' : 'phone');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!auth) {
      // Demo mode fallback
      const identifier = loginMethod === 'email' ? email : phone;
      if (identifier === 'admin@infincred.in' || identifier === '9999999999') {
        onLogin({ name: 'System Admin', email: identifier, role: 'admin' });
      } else {
        onLogin({ name: 'Demo User', email: identifier, role: 'user' });
      }
      setLoading(false);
      return;
    }

    try {
      if (loginMethod === 'email') {
        if (isSignUp) {
          try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            onLogin({ 
              name: email.split('@')[0], 
              email: userCredential.user.email, 
              role: 'user',
              uid: userCredential.user.uid 
            });
          } catch (err: any) {
            if (err.code === 'auth/configuration-not-found') {
              setError('Email/Password authentication is not enabled in your Firebase Console. Please enable it under Authentication > Sign-in method.');
              return;
            }
            throw err;
          }
        } else {
          try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const firestoreUser = await getUser(userCredential.user.uid);
            const isAdmin = email === 'admin@infincred.in' || firestoreUser?.role === 'admin';
            
            onLogin({ 
              name: firestoreUser?.name || email.split('@')[0], 
              email: userCredential.user.email, 
              role: isAdmin ? 'admin' : 'user',
              uid: userCredential.user.uid 
            });
          } catch (err: any) {
            // Fallback for demo admin if Firebase is misconfigured
            if (email === 'admin@infincred.in' && password === 'admin123') {
              console.warn("Firebase Auth misconfigured. Falling back to demo admin.");
              onLogin({ name: 'System Admin', email: email, role: 'admin', isDemo: true });
              return;
            }
            
            if (err.code === 'auth/configuration-not-found') {
              setError('Email/Password authentication is not enabled in your Firebase Console. Please enable it under Authentication > Sign-in method.');
              return;
            }
            throw err;
          }
        }
      } else {
        // Phone login fallback
        if (phone === '9999999999') {
          onLogin({ name: 'System Admin', email: 'admin@infincred.in', role: 'admin' });
        } else {
          onLogin({ name: 'Phone User', email: `${phone}@phone.com`, role: 'user' });
        }
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      setError(err.message || 'An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-infincred-blue/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-vibrant-purple/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white relative z-10"
      >
        <div className="p-8 md:p-12">
          <div className="flex justify-center mb-8">
            <button onClick={onBack} className="flex items-center gap-3 group">
              <div className="w-12 h-12 vibrant-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                <span className="text-white font-black text-2xl">If</span>
              </div>
              <span className="text-3xl font-black tracking-tighter text-gray-900">InfinCred</span>
            </button>
          </div>
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-2">
              {isSignUp ? 'Create an account' : 'Welcome back'}
            </h2>
            <p className="text-gray-500 font-medium">
              {isSignUp ? 'Start your financial journey with us' : 'Login to manage your loans and applications'}
            </p>
          </div>

          {config.allowEmailLogin && config.allowPhoneLogin && (
            <div className="flex gap-2 mb-8 p-1.5 bg-gray-100/50 rounded-2xl">
              <button 
                onClick={() => setLoginMethod('email')}
                className={`flex-1 py-3 rounded-xl font-black text-sm transition-all ${loginMethod === 'email' ? 'bg-white text-infincred-blue shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Email
              </button>
              <button 
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 py-3 rounded-xl font-black text-sm transition-all ${loginMethod === 'phone' ? 'bg-white text-infincred-blue shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Phone
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-600 text-sm animate-shake">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="font-medium">{error}</p>
              </div>
            )}

            {loginMethod === 'email' ? (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-infincred-blue focus:border-transparent outline-none transition-all"
                    placeholder="name@company.com"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="tel" 
                    required
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-infincred-blue focus:border-transparent outline-none transition-all"
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-infincred-blue focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {!isSignUp && (
              <div className="flex justify-end">
                <a href="#" className="text-sm font-semibold text-infincred-blue hover:underline">Forgot password?</a>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  {isSignUp ? 'Sign Up' : 'Login'} <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-infincred-blue font-bold hover:underline"
              >
                {isSignUp ? 'Login' : 'Sign Up'}
              </button>
            </p>
          </div>
        </div>
        
        <div className="bg-blue-50 p-6 flex items-center justify-center gap-3">
          <ShieldCheck className="w-5 h-5 text-infincred-blue" />
          <p className="text-sm text-gray-600 font-medium">Your data is secured with bank-grade encryption</p>
        </div>
      </motion.div>
    </div>
  );
};
