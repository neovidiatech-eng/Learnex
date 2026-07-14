import { User, GraduationCap, FileText, Calendar, Clock, Video } from 'lucide-react';

interface ViewSessionDetailsProps {
  sessionData?: any;
}

export function ViewSessionDetails({ sessionData }: ViewSessionDetailsProps) {
  return (
    <div className="w-[60%] p-6 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none space-y-8">
      
      <div className="grid grid-cols-2 gap-8">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Student</p>
            <p className="text-[14px] font-bold text-slate-800">Deyala Naser ElSayed</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="mt-0.5 w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Teacher</p>
            <p className="text-[14px] font-bold text-slate-800">Hadeer Abdelwahed Elkady</p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="mt-0.5 w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
          <FileText className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Type</p>
          <p className="text-[14px] font-bold text-slate-800">Half Session</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50/50 border border-blue-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-blue-600">
            <Calendar className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">Date</span>
          </div>
          <p className="text-[14px] font-bold text-blue-900">{sessionData?.date || 'July 18, 2026'}</p>
        </div>
        <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-emerald-600">
            <Clock className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">Time</span>
          </div>
          <p className="text-[14px] font-bold text-emerald-900">{sessionData?.time || '07:30 PM — 07:30 PM'}</p>
        </div>
        <div className="bg-amber-50/50 border border-amber-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-amber-600">
            <Clock className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">Duration</span>
          </div>
          <p className="text-[14px] font-bold text-amber-900">0 minutes</p>
        </div>
      </div>

      <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 space-y-3">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Meeting Link</p>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-[13px] font-bold hover:bg-indigo-700 transition-colors shrink-0 cursor-pointer">
            <Video className="w-4 h-4" /> Join Session
          </button>
          <a href="#" className="text-[13px] text-slate-400 font-medium truncate hover:text-indigo-600 transition-colors">
            https://zoom.us/j/3963167488
          </a>
        </div>
      </div>

      <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 space-y-2">
        <div className="flex items-center gap-2 text-slate-400">
          <FileText className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Notes</span>
        </div>
        <p className="text-[13px] text-slate-600 font-medium leading-relaxed wrap-break-word">
          https://zoom.us/j/3963167488https://zoom.us/j/3963167488https://zoom.us/j/3963167488https://zoom.us/j/3963167488https://zoom.us/j/3963167488https://zoom.us/j/3963167488
        </p>
      </div>

    </div>
  );
}
