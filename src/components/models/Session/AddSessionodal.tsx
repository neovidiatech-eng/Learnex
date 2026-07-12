import { useState } from 'react';
import { X, CalendarPlus, Calendar } from 'lucide-react';
import type { Dayjs } from 'dayjs';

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
  const isEditing = !!sessionToEdit;
  const [sessionType, setSessionType] = useState('Batch');
  const [platform, setPlatform] = useState('Zoom');
  const [selectedDays, setSelectedDays] = useState<string[]>(['Mon', 'Wed']);
  const [selectedStudent, setSelectedStudent] = useState('');
  
  // Date and Time states using dayjs for antd
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [startTime, setStartTime] = useState<Dayjs | null>(null);

  if (!isOpen) return null;

  const toggleDay = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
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

    // Generate up to 50 sessions to prevent infinite loop if dates are far apart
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
              <h2 className="text-[16px] font-bold text-slate-900">{isEditing ? "Edit Session" : "Create New Session"}</h2>
              <p className="text-[13px] font-medium text-slate-500">{isEditing ? "Update your session details." : "Configure and schedule sessions."}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden min-h-0">
          
          {/* Left: Form */}
          <div className="w-[55%] p-6 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none space-y-6">
            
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

          {/* Right: Preview */}
          <div className="w-[45%] bg-[#f8fafc] border-l border-slate-100 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-[13px] font-bold text-slate-900">Schedule Preview</h3>
                <p className="text-[11px] font-medium text-slate-400 mt-0.5">{activeSessions.length} Sessions</p>
              </div>
            </div>
            
            {activeSessions.length > 0 ? (
              <SchedulePreviewList sessions={activeSessions} />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center pb-12">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-300 mb-4">
                  <Calendar className="w-6 h-6" />
                </div>
                <p className="text-[13px] font-semibold text-slate-400">No sessions generated yet</p>
              </div>
            )}
            
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-[13px] font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200"
          >
            Cancel
          </button>
          <button className="px-6 py-2.5 text-[13px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm">
            {isEditing ? "Update Session" : "Schedule Session"}
          </button>
        </div>

      </div>
    </div>
  );
}
