import React, { useState } from 'react';
import { Search, X, CheckCircle, Clock, Video, AlertCircle } from 'lucide-react';
import { BusinessApplication } from '../types';
import { getApplicationByTracking } from '../services/dbService';

interface StatusCheckerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StatusChecker: React.FC<StatusCheckerProps> = ({ isOpen, onClose }) => {
  const [queryText, setQueryText] = useState('');
  const [loading, setLoading] = useState(false);
  const [resultApp, setResultApp] = useState<BusinessApplication | null>(null);
  const [searched, setSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryText.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setSearched(true);

    try {
      const app = await getApplicationByTracking(queryText);
      setResultApp(app);
      if (!app) {
        setErrorMsg('No application found with this phone number or tracking code.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Error searching applications.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> Completed</span>;
      case 'approved':
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> Approved</span>;
      case 'in_production':
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center gap-1.5"><Video className="w-3.5 h-3.5" /> In Video Production</span>;
      case 'rejected':
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 border border-red-500/30 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5" /> Review Required</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Under Review</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center mx-auto mb-3 border border-blue-600/20">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Track Your Application</h3>
          <p className="text-xs text-slate-400 mt-1">
            Enter your 10-digit mobile number or tracking code (e.g. FJ-8492)
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            type="text"
            required
            value={queryText}
            onChange={e => setQueryText(e.target.value)}
            placeholder="Phone number or FJ-XXXX"
            className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl text-sm transition-colors flex items-center gap-2 shrink-0 disabled:opacity-50"
          >
            {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Search'}
          </button>
        </form>

        {searched && (
          <div className="space-y-4">
            {errorMsg && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {resultApp && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-blue-400">{resultApp.trackingCode}</span>
                  {getStatusBadge(resultApp.status)}
                </div>

                <div>
                  <h4 className="text-lg font-bold text-white">{resultApp.businessName}</h4>
                  <p className="text-xs text-slate-400">Owner: {resultApp.ownerName} • {resultApp.phone}</p>
                </div>

                <p className="text-sm text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                  {resultApp.description}
                </p>

                {resultApp.adminNotes && (
                  <div className="text-xs bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl text-blue-300">
                    <strong>Admin Update:</strong> {resultApp.adminNotes}
                  </div>
                )}

                {resultApp.videoUrl && (
                  <div className="pt-2">
                    <a
                      href={resultApp.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all"
                    >
                      <Video className="w-4 h-4" /> Watch Promotional Video
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
