import { X, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ViewSessionDetails } from './components/ViewSessionDetails';
import type { Session } from '../../../types/sessions';

interface ViewSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionData?: Session;
}

export default function ViewSessionModal({ isOpen, onClose, sessionData }: ViewSessionModalProps) {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-100 flex items-center justify-center p-4">
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-slate-900">{t('sessions.viewTitle', 'Session Details')}</h2>
              <p className="text-[13px] font-medium text-slate-500">{sessionData?.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[11px] font-bold rounded-lg tracking-wider uppercase">
              {sessionData?.status}
            </span>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div>
          <ViewSessionDetails sessionData={sessionData} />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-white">
          <button 
            onClick={onClose} 
            className="w-full py-3.5 bg-[#0f172a] hover:bg-slate-800 text-white text-[14px] font-bold rounded-xl transition-colors cursor-pointer"
          >
            {t('common.close', 'Close')}
          </button>
        </div>

      </div>
    </div>
  );
}
