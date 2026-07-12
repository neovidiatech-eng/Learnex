export interface SessionPreview {
  date: string;
  month: string;
  time: string;
  courseName: string;
  available: boolean;
}

interface SchedulePreviewListProps {
  sessions: SessionPreview[];
}

export function SchedulePreviewList({ sessions }: SchedulePreviewListProps) {
  return (
    <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none flex flex-col gap-3">
      {sessions.map((session, index) => (
        <div key={index} className="bg-white border border-slate-100 rounded-xl p-3 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col items-center justify-center min-w-12.5 border-r border-slate-100 pr-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase">{session.month}</span>
            <span className="text-lg font-bold text-slate-800">{session.date}</span>
          </div>
          <div className="flex flex-col justify-center gap-1">
            <div className="flex items-center">
              <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${session.available ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                {session.available ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <p className="text-[12px] font-medium text-slate-500">{session.courseName}</p>
            <p className="text-[11px] font-bold text-slate-400">{session.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
