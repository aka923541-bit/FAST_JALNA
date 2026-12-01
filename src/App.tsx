import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ApplicationForm } from './components/ApplicationForm';
import { Showcase } from './components/Showcase';
import { StatusChecker } from './components/StatusChecker';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { fetchApplications } from './services/dbService';
import { BusinessApplication } from './types';
import { Sparkles, Video, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isStatusCheckerOpen, setIsStatusCheckerOpen] = useState(false);
  const [applications, setApplications] = useState<BusinessApplication[]>([]);

  const loadApps = async () => {
    try {
      const data = await fetchApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadApps();

    // Check if URL hash or query indicates admin
    const checkAdminRoute = () => {
      if (window.location.hash === '#admin' || window.location.search.includes('admin=true')) {
        setIsAdminMode(true);
        const logged = localStorage.getItem('fast_jalna_admin_logged') === 'true';
        setIsAdminLoggedIn(logged);
      } else {
        setIsAdminMode(false);
      }
    };

    checkAdminRoute();
    window.addEventListener('hashchange', checkAdminRoute);
    return () => window.removeEventListener('hashchange', checkAdminRoute);
  }, []);

  const handleOpenAdmin = () => {
    window.location.hash = '#admin';
    setIsAdminMode(true);
    const logged = localStorage.getItem('fast_jalna_admin_logged') === 'true';
    setIsAdminLoggedIn(logged);
  };

  const handleGoHome = () => {
    window.location.hash = '';
    setIsAdminMode(false);
  };

  const handleNewApplication = (app: BusinessApplication) => {
    setApplications(prev => [app, ...prev]);
  };

  if (isAdminMode) {
    if (!isAdminLoggedIn) {
      return (
        <AdminLogin
          onLoginSuccess={() => setIsAdminLoggedIn(true)}
          onBackToHome={handleGoHome}
        />
      );
    }
    return (
      <AdminDashboard
        onLogout={() => {
          localStorage.removeItem('fast_jalna_admin_logged');
          setIsAdminLoggedIn(false);
          handleGoHome();
        }}
        onGoHome={handleGoHome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-slate-950">
      <Navbar
        onOpenStatusChecker={() => setIsStatusCheckerOpen(true)}
        onOpenAdmin={handleOpenAdmin}
        isAdminMode={isAdminMode}
        onGoHome={handleGoHome}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-900">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold mb-6 border border-emerald-500/20 shadow-lg shadow-emerald-500/10">
              <Sparkles className="w-4 h-4" /> Free AI Promotional Video Campaign for Jalna
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
              Grow Your Jalna Business With <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">Professional AI Videos</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              We are empowering local shops, manufacturers, and artisans in Jalna with high-converting promotional videos—completely free of charge.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#apply-form"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow-xl shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Apply For Free Video</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <button
                onClick={() => setIsStatusCheckerOpen(true)}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-base transition-colors border border-slate-800 flex items-center justify-center gap-2"
              >
                Check Application Status
              </button>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-12 border-t border-slate-900">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">100%</div>
                <div className="text-xs text-slate-400">Free For Jalna Shops</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">AI-Assisted</div>
                <div className="text-xs text-slate-400">Script & Voiceover</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">Verified</div>
                <div className="text-xs text-slate-400">Local Inspection</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-white mb-1">Fast</div>
                <div className="text-xs text-slate-400">Delivery in 48 Hours</div>
              </div>
            </div>
          </div>
        </div>

        {/* Showcase Section */}
        <Showcase applications={applications} />

        {/* Application Form Section */}
        <ApplicationForm onApplicationSubmitted={handleNewApplication} />
      </main>

      <Footer />

      {/* Status Checker Modal */}
      <StatusChecker
        isOpen={isStatusCheckerOpen}
        onClose={() => setIsStatusCheckerOpen(false)}
      />
    </div>
  );
}
