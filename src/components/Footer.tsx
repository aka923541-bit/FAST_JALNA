import React from 'react';
import { MapPin, Heart, ShieldAlert } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05080f] border-t border-slate-900 text-slate-400 py-16 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 px-2 rounded-xl bg-[#0d1322] border border-slate-800 flex items-center justify-center">
              <img 
                src="/assets/aistudio/file_0000000006bc821195ba56ac70bd3337_5747f0c3.png" 
                alt="Fast Jalna Logo" 
                className="h-7 object-contain"
              />
            </div>
            <span className="text-sm font-bold text-white tracking-wider">FAST JALNA</span>
          </div>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            Empowering Jalna local shops, manufacturers, artisans, and service providers with high-converting AI-assisted promotional video campaigns completely free of cost.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <MapPin className="w-4 h-4 text-red-500" />
            <span>Jalna, Maharashtra, India (@fast_jalna)</span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Campaign Standards</h3>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              100% Free for Jalna Businesses
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              Verified Store Inspection
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              AI-Powered Script & Voiceover
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              Secure Google OAuth Admin Access
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Security & Authorization</h3>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            All business submissions are securely verified. The administrator dashboard is exclusively restricted to authorized Google accounts.
          </p>
          <div className="flex items-center gap-2 text-xs text-amber-400/90 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Authorized Admin: shaikhadnanjaved93@gmail.com</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>© {new Date().getFullYear()} Fast Jalna Campaign. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Built with <Heart className="w-3.5 h-3.5 text-red-500 inline fill-red-500" /> for Jalna local commerce
        </p>
      </div>
    </footer>
  );
};
