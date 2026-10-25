import { User, GraduationCap, Calendar, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Session } from '../../../../types/sessions';
import dayjs from 'dayjs';

interface ViewSessionDetailsProps {
  sessionData?: Session;
}

export function ViewSessionDetails({ sessionData }: ViewSessionDetailsProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    return dayjs(dateStr).locale(isRtl ? 'ar' : 'en').format("DD MMM YYYY");
  };

  const formatTime = (dateStr?: string) => {
    if (!dateStr) return "-";
    return dayjs(dateStr).locale(isRtl ? 'ar' : 'en').format("hh:mm A");
  };

  return (
    <div className="w-[100%] p-6 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none space-y-8">

      <div className="grid grid-cols-2 gap-8">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{t('sessions.student', 'Student')}</p>
            <p className="text-[14px] font-bold text-slate-800">{sessionData?.student?.fullName || '-'}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="mt-0.5 w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{t('sessions.teacher', 'Teacher')}</p>
            <p className="text-[14px] font-bold text-slate-800">{sessionData?.teacher?.fullName || '-'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-green-50/50 border border-green-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-green-600">
            <Clock className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">{t('sessions.startAt', 'Start At')}</span>
          </div>
          <p className="text-[14px] font-bold text-green-900">{formatDate(sessionData?.startAt)} - {formatTime(sessionData?.startAt)}</p>
        </div>
        <div className="bg-red-50/50 border border-red-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-red-600">
            <Clock className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">{t('sessions.endAt', 'End At')}</span>
          </div>
          <p className="text-[14px] font-bold text-red-900">{formatDate(sessionData?.endAt)} - {formatTime(sessionData?.endAt)}</p>
        </div>
        <div className="bg-amber-50/50 border border-amber-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-amber-600">
            <Calendar className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">{t('sessions.createdAt', 'Created At')}</span>
          </div>
          <p className="text-[14px] font-bold text-amber-900">{formatDate(sessionData?.createdAt)} - {formatTime(sessionData?.createdAt)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-green-50/50 border border-green-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-green-600">
            <Clock className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">{t('sessions.actualStart', 'Actual Start')}</span>
          </div>
          <p className="text-[14px] font-bold text-green-900">{formatTime(sessionData?.actualStartAt)}</p>
        </div>
        <div className="bg-red-50/50 border border-red-100/50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2 text-red-600">
            <Clock className="w-4 h-4" />
            <span className="text-[11px] font-bold uppercase tracking-wider">{t('sessions.actualEnd', 'Actual End')}</span>
          </div>
          <p className="text-[14px] font-bold text-red-900">{formatTime(sessionData?.actualEndAt)}</p>
        </div>
      </div>

    </div>
  );
}
