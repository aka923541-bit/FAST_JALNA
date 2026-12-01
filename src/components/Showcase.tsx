import React from 'react';
import { Play, Star, CheckCircle, Award } from 'lucide-react';
import { BusinessApplication } from '../types';

interface ShowcaseProps {
  applications: BusinessApplication[];
}

export const Showcase: React.FC<ShowcaseProps> = ({ applications }) => {
  const approvedApps = applications.filter(app => app.status === 'completed' || app.status === 'approved');

  return (
    <section className="py-20 bg-[#070a12] border-y border-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 text-red-400 text-xs font-bold mb-4 border border-red-500/20 shadow-lg">
            <Award className="w-3.5 h-3.5" /> Jalna Success Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Promotional Videos Created For Local Businesses
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Explore local shops and businesses in Jalna that transformed their customer reach with our free AI video campaign.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {approvedApps.map((app) => (
            <div 
              key={app.id} 
              className="bg-[#0d1322] border border-slate-800/80 rounded-3xl overflow-hidden hover:border-slate-700 transition-all shadow-2xl group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 bg-slate-950 overflow-hidden">
                  <img 
                    src={app.imageUrls[0] || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'} 
                    alt={app.businessName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1322] via-[#0d1322]/20 to-transparent"></div>
                  
                  {/* Watermark Logo on Image */}
                  <div className="absolute top-3 left-3 bg-[#0d1322]/80 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-slate-800 shadow-lg flex items-center gap-2">
                    <img 
                      src="/assets/aistudio/file_0000000006bc821195ba56ac70bd3337_5747f0c3.png" 
                      alt="Fast Jalna Watermark" 
                      className="h-5 object-contain"
                    />
                  </div>

                  <div className="absolute top-3 right-3 bg-emerald-500/20 backdrop-blur-md text-emerald-400 text-[11px] font-semibold px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> {app.category}
                  </div>

                  {app.videoUrl && (
                    <a
                      href={app.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform">
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      </div>
                    </a>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-red-400 font-bold">{app.trackingCode}</span>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-red-400 transition-colors">
                    {app.businessName}
                  </h3>
                  <p className="text-xs text-slate-400 mb-3 font-medium">Owner: {app.ownerName} • {app.address}</p>
                  <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span>Status: <strong className="text-emerald-400 capitalize">{app.status.replace('_', ' ')}</strong></span>
                  {app.videoUrl ? (
                    <a 
                      href={app.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-400 hover:text-red-300 font-bold flex items-center gap-1"
                    >
                      Watch Video <Play className="w-3 h-3 fill-red-400" />
                    </a>
                  ) : (
                    <span className="text-slate-400 italic">Video in production</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
