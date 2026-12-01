import React from 'react';
import { Shield, CheckCircle2, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenStatusChecker: () => void;
  onOpenAdmin: () => void;
  isAdminMode: boolean;
  onGoHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenStatusChecker,
  onOpenAdmin,
  isAdminMode,
  onGoHome,
}) => {
  return (
    <header className="bg-[#070a12]/90 backdrop-blur-xl border-b border-slate-800/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 group">
          <div 
            onClick={onOpenAdmin}
            className="h-12 px-3 rounded-2xl bg-[#0d1322] border border-slate-800 flex items-center justify-center shadow-lg hover:border-red-500/50 transition-all cursor-pointer relative group"
            title="Click logo for Admin Portal"
          >
            <img 
              src="/assets/aistudio/file_0000000006bc821195ba56ac70bd3337_5747f0c3.png" 
              alt="Fast Jalna Logo" 
              className="h-9 object-contain"
            />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 border-2 border-[#070a12] rounded-full flex items-center justify-center text-[9px] text-white font-bold shadow">
              A
            </span>
          </div>
          <div 
            onClick={onGoHome}
            className="cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold tracking-tight text-white uppercase">Free Video Campaign</span>
              <span className="text-[10px] bg-red-500/10 text-red-400 font-bold px-2 py-0.5 rounded-full border border-red-500/20">
                Jalna
              </span>
            </div>
            <p className="text-xs text-slate-400">@fast_jalna</p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {!isAdminMode && (
            <>
              <button
                onClick={onOpenStatusChecker}
                className="hidden sm:flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-[#0d1322] text-slate-200 hover:bg-slate-800 hover:text-white transition-colors border border-slate-800"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Track Application
              </button>
              
              <a
                href="#apply-form"
                className="text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/25 transition-all hover:shadow-red-600/40"
              >
                Apply For Free Video
              </a>
            </>
          )}

          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl bg-[#0d1322] hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-800"
            title="Admin Portal"
          >
            <Shield className="w-4 h-4 text-red-500" />
            <span className="hidden md:inline">Admin</span>
          </button>
        </div>
      </div>
    </header>
  );
};
