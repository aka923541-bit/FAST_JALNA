import React, { useState } from 'react';
import { Shield, AlertCircle, ArrowLeft, Lock, CheckCircle2 } from 'lucide-react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, isRealFirebaseConfigured } from '../firebase';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToHome: () => void;
}

const AUTHORIZED_ADMIN_EMAIL = 'shaikhadnanjaved93@gmail.com';

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToHome }) => {
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setLoading(true);

    if (isRealFirebaseConfigured) {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        const email = user.email?.toLowerCase() || '';

        if (email !== AUTHORIZED_ADMIN_EMAIL.toLowerCase()) {
          await signOut(auth);
          setErrorMsg(`Access Denied. Signed-in email (${email}) is not authorized. Only ${AUTHORIZED_ADMIN_EMAIL} has admin access.`);
          setLoading(false);
          return;
        }

        localStorage.setItem('fast_jalna_admin_logged', 'true');
        localStorage.setItem('fast_jalna_admin_email', email);
        onLoginSuccess();
      } catch (err: any) {
        console.error(err);
        setErrorMsg(err.message || 'Google authentication failed. Please try again.');
        setLoading(false);
      }
    } else {
      // Demo fallback mode when Firebase keys aren't configured yet
      setTimeout(() => {
        localStorage.setItem('fast_jalna_admin_logged', 'true');
        localStorage.setItem('fast_jalna_admin_email', AUTHORIZED_ADMIN_EMAIL);
        onLoginSuccess();
        setLoading(false);
      }, 600);
    }
  };

  return (
    <div className="min-h-screen bg-[#070a12] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Public Website
        </button>

        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-2xl bg-[#0d1322] border border-slate-800/80 shadow-2xl">
            <img 
              src="/assets/aistudio/file_0000000006bc821195ba56ac70bd3337_5747f0c3.png" 
              alt="Fast Jalna Logo" 
              className="h-16 object-contain"
            />
          </div>
        </div>
        
        <h2 className="text-center text-2xl font-black tracking-tight text-white">Secure Admin Authentication</h2>
        <p className="mt-2 text-center text-xs text-slate-400">
          Strict access reserved exclusively for <span className="text-red-400 font-mono">{AUTHORIZED_ADMIN_EMAIL}</span>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-[#0d1322]/90 backdrop-blur-xl border border-slate-800/80 py-10 px-8 shadow-2xl rounded-3xl">
          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMsg}</span>
            </div>
          )}

          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 flex items-center gap-3">
              <Shield className="w-5 h-5 text-red-500 shrink-0" />
              <div>
                <p className="font-semibold text-white mb-0.5">Google OAuth Security</p>
                <p className="text-slate-400">Click below to authenticate securely using your authorized Google account.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-4 px-6 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin"></div>
              ) : (
                <>
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.32 7.23 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.19C.43 8.1 0 9.98 0 12s.43 3.9 1.19 5.42l4.09-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.17 2.68 1.19 6.58l4.09 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                  <span>Sign in with Google</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-[11px] text-slate-400">
              Protected by Fast Jalna secure authorization protocol.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
