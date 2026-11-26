import { RefreshCw, ExternalLink, Video } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function ViewSessionRecurring() {
  const { t } = useTranslation();
  return (
    <div className="w-[40%] border-l border-slate-100 flex flex-col bg-white">
      <div className="p-5 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-700">
          <RefreshCw className="w-4 h-4 text-indigo-500" />
          <span className="text-[14px] font-bold">{t('sessions.recurringSessions', 'Recurring Sessions')}</span>
        </div>
        <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 text-[11px] font-bold rounded-lg uppercase">
          11 {t('sessions.title', 'Sessions')}
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
        {/* Recurring Item */}
        <div className="relative pl-6">
          <div className="absolute -left-px top-8 -bottom-8 w-0.5 bg-slate-100"></div>
          <div className="absolute -left-1.25 top-6 w-2.5 h-2.5 rounded-full bg-white border-2 border-indigo-200 z-10"></div>
          
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Saturday</p>
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[14px] font-bold text-slate-800">August 1, 2026</p>
              <p className="text-[12px] font-medium text-slate-500 mt-0.5">07:30 PM - 07:30 PM</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:border-indigo-100 transition-colors relative group">
            <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
              <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-md uppercase">{t('sessions.scheduled', 'Scheduled')}</span>
              <a href="#" className="text-slate-300 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <h4 className="text-[12px] font-bold text-indigo-600 mb-1 uppercase tracking-wide">Lecture 3</h4>
            <h3 className="text-[15px] font-bold text-slate-800 mb-2 pr-20">Widgets</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed mb-3 pr-4">
              Learn about FlutterFlow widgets and how they are used to build interactive and beautiful mobile app interfaces.
            </p>
            <a href="#" className="text-[13px] font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5">
              <Video className="w-4 h-4" /> {t('sessions.watchVideo', 'Watch Video')}
            </a>
          </div>
        </div>

        {/* Another Recurring Item */}
        <div className="relative pl-6">
          <div className="absolute -left-1.25 top-6 w-2.5 h-2.5 rounded-full bg-white border-2 border-indigo-200 z-10"></div>
          
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Saturday</p>
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-[14px] font-bold text-slate-800">August 8, 2026</p>
              <p className="text-[12px] font-medium text-slate-500 mt-0.5">07:30 PM - 07:30 PM</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:border-indigo-100 transition-colors relative group">
            <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
              <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-md uppercase">{t('sessions.scheduled', 'Scheduled')}</span>
              <a href="#" className="text-slate-300 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <h4 className="text-[12px] font-bold text-indigo-600 mb-1 uppercase tracking-wide">Lecture 4</h4>
            <h3 className="text-[15px] font-bold text-slate-800 mb-2 pr-20">Navigation</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed mb-3 pr-4">
              Learn how to navigate between screens and pass data across the application.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
