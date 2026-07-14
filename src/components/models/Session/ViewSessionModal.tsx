import { X, Calendar } from 'lucide-react';
import { ViewSessionDetails } from './components/ViewSessionDetails';
import { ViewSessionRecurring } from './components/ViewSessionRecurring';

interface ViewSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionData?: any; // To receive the actual session data
}

export default function ViewSessionModal({ isOpen, onClose, sessionData }: ViewSessionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-100 flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-slate-900">Session Details</h2>
              <p className="text-[13px] font-medium text-slate-500">{sessionData?.title || 'FlutterFlow'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[11px] font-bold rounded-lg tracking-wider uppercase">
              {sessionData?.status || 'SCHEDULED'}
            </span>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden min-h-0">
          
          <ViewSessionDetails sessionData={sessionData} />
          <ViewSessionRecurring />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-white">
          <button 
            onClick={onClose} 
            className="w-full py-3.5 bg-[#0f172a] hover:bg-slate-800 text-white text-[14px] font-bold rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
