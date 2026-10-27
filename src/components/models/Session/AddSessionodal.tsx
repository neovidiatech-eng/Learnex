import { X, CalendarPlus, Calendar } from 'lucide-react';
import type { Dayjs } from 'dayjs';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';

import { sessionSchema, type SessionFormValues } from '../../../lib/schema/SessionSchema';

import { SessionBasicInfo } from './components/SessionBasicInfo';
import { SessionSchedule } from './components/SessionSchedule';
import { SessionLinks } from './components/SessionLinks';
import { SchedulePreviewList, type SessionPreview } from './components/SchedulePreviewList';

interface AddSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionToEdit?: any; 
}

export default function AddSessionModal({ isOpen, onClose, sessionToEdit }: AddSessionModalProps) {
  const { t } = useTranslation();
  const isEditing = !!sessionToEdit;

  const methods = useForm<SessionFormValues>({
    resolver: zodResolver(sessionSchema),
    defaultValues: {
      sessionType: sessionToEdit?.sessionType || 'Batch',
      platform: sessionToEdit?.platform || 'Zoom',
      selectedDays: sessionToEdit?.selectedDays || ['Mon', 'Wed'],
      studentId: sessionToEdit?.studentId || '',
      startDate: sessionToEdit?.startDate || null,
      endDate: sessionToEdit?.endDate || null,
      date: sessionToEdit?.date || null,
      startTime: sessionToEdit?.startTime || null,
      ...sessionToEdit
    }
  });

  const { watch, handleSubmit, setValue } = methods;

  const sessionType = watch('sessionType') || 'Batch';
  const platform = watch('platform') || 'Zoom';
  const selectedDays = watch('selectedDays') || [];
  const selectedStudent = watch('studentId') || '';
  
  // Single selected date to handle the UI state mapping easily
  const selectedDate = watch(sessionType === 'Batch' ? 'startDate' : 'date');
  const endDate = watch('endDate');
  const startTime = watch('startTime');

  if (!isOpen) return null;

  const setSessionType = (val: string) => setValue('sessionType', val as 'Single' | 'Batch');
  const setPlatform = (val: string) => setValue('platform', val);
  const setSelectedStudent = (val: string) => setValue('studentId', val);
  
  const setSelectedDate = (val: Dayjs | null) => {
    if (sessionType === 'Batch') {
      setValue('startDate', val);
    } else {
      setValue('date', val);
    }
  };
  const setEndDate = (val: Dayjs | null) => setValue('endDate', val);
  const setStartTime = (val: Dayjs | null) => setValue('startTime', val);

  const toggleDay = (day: string) => {
    const prev = watch('selectedDays') || [];
    setValue('selectedDays', prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };

  const onSubmit = (data: SessionFormValues) => {
    console.log("Submitting session:", data);
    onClose();
  };

  // Generate sessions dynamically
  let generatedSessions: SessionPreview[] = [];

  if (sessionType === 'Single' && selectedDate && startTime) {
    generatedSessions = [{
      date: selectedDate.format('DD'),
      month: selectedDate.format('MMM').toUpperCase(),
      time: startTime.format('HH:mm'),
      courseName: 'Mobile App (Flutter Flow)',
      available: true
    }];
  } else if (sessionType === 'Batch' && selectedDate && endDate && startTime && selectedDays.length > 0) {
    let current = selectedDate.clone();
    const end = endDate.clone();
    
    const dayMap: { [key: string]: number } = {
      'Sun': 0, 'Mon': 1, 'Tue': 2, 'Wed': 3, 'Thu': 4, 'Fri': 5, 'Sat': 6
    };
    const validDays = selectedDays.map(d => dayMap[d]);

    let count = 0;
    while ((current.isBefore(end) || current.isSame(end, 'day')) && count < 50) {
      if (validDays.includes(current.day())) {
        generatedSessions.push({
          date: current.format('DD'),
          month: current.format('MMM').toUpperCase(),
          time: startTime.format('HH:mm'),
          courseName: 'Mobile App (Flutter Flow)',
          available: true
        });
        count++;
      }
      current = current.add(1, 'day');
    }
  }

  const activeSessions = generatedSessions;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-100 flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-212.5 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <CalendarPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-slate-900">
                {isEditing ? t('sessions.editTitle', 'Edit Session') : t('sessions.addTitle', 'Create New Session')}
              </h2>
              <p className="text-[13px] font-medium text-slate-500">
                {isEditing ? t('sessions.editSubtitle', 'Update your session details.') : t('sessions.addSubtitle', 'Configure and schedule sessions.')}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden min-h-0">
          
          {/* Left: Form */}
          <FormProvider {...methods}>
            <div className="w-full md:w-[55%] p-6 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none space-y-6">
              
              <SessionBasicInfo 
                sessionType={sessionType}
                selectedStudent={selectedStudent}
                setSelectedStudent={setSelectedStudent}
              />

              <SessionSchedule 
                sessionType={sessionType}
                setSessionType={setSessionType}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                endDate={endDate}
                setEndDate={setEndDate}
                startTime={startTime}
                setStartTime={setStartTime}
                selectedDays={selectedDays}
                toggleDay={toggleDay}
              />

              <SessionLinks 
                sessionType={sessionType}
                platform={platform}
                setPlatform={setPlatform}
              />

            </div>
          </FormProvider>

          {/* Right: Preview */}
          <div className="w-full md:w-[45%] bg-[#f8fafc] border-t md:border-t-0 md:border-s border-slate-100 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-[13px] font-bold text-slate-900">{t('sessions.schedulePreview', 'Schedule Preview')}</h3>
                <p className="text-[11px] font-medium text-slate-400 mt-0.5">{t('sessions.sessionsCount', { count: activeSessions.length, defaultValue: `${activeSessions.length} Sessions` })}</p>
              </div>
            </div>
            
            {activeSessions.length > 0 ? (
              <SchedulePreviewList sessions={activeSessions} />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center pb-12">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-300 mb-4">
                  <Calendar className="w-6 h-6" />
                </div>
                <p className="text-[13px] font-semibold text-slate-400">{t('sessions.noSessionsYet', 'No sessions generated yet')}</p>
              </div>
            )}
            
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
          >
            {t('common.cancel', 'Cancel')}
          </button>
          <button 
            onClick={handleSubmit(onSubmit)}
            className="px-6 py-2.5 text-[13px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm cursor-pointer"
          >
            {isEditing ? t('sessions.updateSession', 'Update Session') : t('sessions.scheduleSession', 'Schedule Session')}
          </button>
        </div>

      </div>
    </div>
  );
}
