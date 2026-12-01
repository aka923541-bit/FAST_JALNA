import React, { useState, useEffect } from 'react';
import { 
  Shield, LogOut, Search, Filter, CheckCircle2, Clock, Video, 
  AlertCircle, Trash2, ExternalLink, Eye, Edit3, X, Save, Building2, Phone, MapPin, Sparkles, RefreshCw 
} from 'lucide-react';
import { BusinessApplication, ApplicationStatus } from '../types';
import { fetchApplications, updateApplicationStatus, deleteApplication } from '../services/dbService';

interface AdminDashboardProps {
  onLogout: () => void;
  onGoHome: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, onGoHome }) => {
  const [applications, setApplications] = useState<BusinessApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedApp, setSelectedApp] = useState<BusinessApplication | null>(null);

  // Edit modal state
  const [editStatus, setEditStatus] = useState<ApplicationStatus>('pending');
  const [editNotes, setEditNotes] = useState('');
  const [editVideoUrl, setEditVideoUrl] = useState('');
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenDetail = (app: BusinessApplication) => {
    setSelectedApp(app);
    setEditStatus(app.status);
    setEditNotes(app.adminNotes || '');
    setEditVideoUrl(app.videoUrl || '');
  };

  const handleSaveDetail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;

    setSaving(true);
    try {
      await updateApplicationStatus(selectedApp.id, editStatus, editNotes, editVideoUrl);
      await loadData();
      setSelectedApp(null);
    } catch (err) {
      console.error(err);
      alert('Failed to update application');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this application?')) return;
    try {
      await deleteApplication(id);
      await loadData();
      if (selectedApp?.id === id) setSelectedApp(null);
    } catch (err) {
      console.error(err);
      alert('Failed to delete application');
    }
  };

  const filteredApps = applications.filter(app => {
    const matchesSearch = 
      app.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.phone.includes(searchQuery) ||
      app.trackingCode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalCount = applications.length;
  const pendingCount = applications.filter(a => a.status === 'pending').length;
  const inProdCount = applications.filter(a => a.status === 'in_production' || a.status === 'approved').length;
  const completedCount = applications.filter(a => a.status === 'completed').length;

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Admin Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-wide">FAST JALNA ADMIN</h1>
                <span className="text-[10px] bg-blue-500/20 text-blue-400 font-semibold px-2 py-0.5 rounded-full border border-blue-500/30">
                  Secure Portal
                </span>
              </div>
              <p className="text-xs text-slate-400">Manage business applications and AI video production</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onGoHome}
              className="text-xs font-medium px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700"
            >
              Public Website
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors border border-red-500/20"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Total Submissions</p>
            <p className="text-3xl font-black text-white">{totalCount}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">Pending Review</p>
            <p className="text-3xl font-black text-amber-400">{pendingCount}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">In Video Production</p>
            <p className="text-3xl font-black text-indigo-400">{inProdCount}</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">Completed Videos</p>
            <p className="text-3xl font-black text-emerald-400">{completedCount}</p>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by business, phone, code..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
            {['all', 'pending', 'approved', 'in_production', 'completed', 'rejected'].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-colors border ${
                  statusFilter === st 
                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/20' 
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
            
            <button
              onClick={loadData}
              className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors ml-2"
              title="Refresh list"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Applications Table / Grid */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          {loading ? (
            <div className="p-12 text-center text-slate-400">Loading applications...</div>
          ) : filteredApps.length === 0 ? (
            <div className="p-12 text-center text-slate-400">No applications found matching your criteria.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/50 text-slate-400 text-xs uppercase tracking-wider">
                    <th className="py-4 px-6">Tracking / Date</th>
                    <th className="py-4 px-6">Business Details</th>
                    <th className="py-4 px-6">Contact</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredApps.map(app => (
                    <tr key={app.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-6">
                        <span className="font-mono text-xs text-blue-400 font-bold block mb-1">{app.trackingCode}</span>
                        <span className="text-xs text-slate-400">{new Date(app.createdAt).toLocaleDateString()}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-white mb-0.5">{app.businessName}</div>
                        <div className="text-xs text-slate-400">{app.category} • {app.address}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-white text-xs font-medium">{app.ownerName}</div>
                        <div className="text-xs text-slate-400">{app.phone}</div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                          app.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                          app.status === 'approved' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                          app.status === 'in_production' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' :
                          app.status === 'rejected' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                          'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}>
                          {app.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          onClick={() => handleOpenDetail(app)}
                          className="px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 font-medium text-xs border border-blue-500/30 inline-flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Manage
                        </button>
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="p-1.5 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-500/30"
                          title="Delete application"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Edit / Management Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl my-8">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-blue-400 font-bold">{selectedApp.trackingCode}</span>
              <span className="text-xs text-slate-400">• Submitted {new Date(selectedApp.createdAt).toLocaleString()}</span>
            </div>
            <h3 className="text-2xl font-black text-white mb-6">{selectedApp.businessName}</h3>

            <form onSubmit={handleSaveDetail} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-sm">
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Owner Name</span>
                  <strong className="text-white">{selectedApp.ownerName}</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Phone Number</span>
                  <strong className="text-white">{selectedApp.phone}</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Category</span>
                  <strong className="text-white">{selectedApp.category}</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Address</span>
                  <strong className="text-white">{selectedApp.address}</strong>
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-300 block mb-1 uppercase tracking-wider">Business Description</span>
                <p className="text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800 leading-relaxed">
                  {selectedApp.description}
                </p>
              </div>

              {/* Photos Gallery */}
              <div>
                <span className="text-xs font-semibold text-slate-300 block mb-2 uppercase tracking-wider">Uploaded Photos ({selectedApp.imageUrls.length})</span>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {selectedApp.imageUrls.map((img, i) => (
                    <a 
                      key={i} 
                      href={img} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="aspect-square rounded-xl overflow-hidden bg-slate-950 border border-slate-800 relative group"
                    >
                      <img src={img} alt="Business photo" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <ExternalLink className="w-4 h-4 text-white" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Application Status</label>
                  <select
                    value={editStatus}
                    onChange={e => setEditStatus(e.target.value as ApplicationStatus)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500 text-sm"
                  >
                    <option value="pending">Pending Review</option>
                    <option value="approved">Approved</option>
                    <option value="in_production">In Video Production</option>
                    <option value="completed">Completed & Published</option>
                    <option value="rejected">Requires Changes / Rejected</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Promotional Video URL (YouTube/MP4)</label>
                  <input
                    type="url"
                    value={editVideoUrl}
                    onChange={e => setEditVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Admin Internal Notes</label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={e => setEditNotes(e.target.value)}
                  placeholder="Notes on video script, verification details..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Save className="w-4 h-4" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
