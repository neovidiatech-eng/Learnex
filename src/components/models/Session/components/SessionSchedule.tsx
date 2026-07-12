import { DatePicker, TimePicker } from 'antd';
import type { Dayjs } from 'dayjs';

import { FormLabel } from '../../../ui/Form/FormLabel';

interface SessionScheduleProps {
  sessionType: string;
  setSessionType: (type: string) => void;
  selectedDate: Dayjs | null;
  setSelectedDate: (date: Dayjs | null) => void;
  endDate: Dayjs | null;
  setEndDate: (date: Dayjs | null) => void;
  startTime: Dayjs | null;
  setStartTime: (time: Dayjs | null) => void;
  selectedDays: string[];
  toggleDay: (day: string) => void;
}

export function SessionSchedule({
  sessionType,
  setSessionType,
  selectedDate,
  setSelectedDate,
  endDate,
  setEndDate,
  startTime,
  setStartTime,
  selectedDays,
  toggleDay
}: SessionScheduleProps) {
  return (
    <div className="space-y-6 mt-6">
      <div className="flex bg-slate-50 border border-slate-100 p-1.5 rounded-xl w-full">
        {['Single', 'Batch'].map(type => (
          <button
            key={type}
            onClick={() => setSessionType(type)}
            className={`flex-1 py-1.5 text-[13px] font-bold rounded-lg transition-all ${sessionType === type ? 'bg-white text-indigo-600 shadow-sm border border-slate-100' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {type}
          </button>
        ))}
      </div>

      {sessionType === 'Batch' ? (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <FormLabel text="Start Date" />
              <DatePicker 
                className="w-full h-10.5 rounded-xl border-slate-200 text-[13px]" 
                value={selectedDate}
                onChange={(date) => setSelectedDate(date)}
              />
            </div>
            <div>
              <FormLabel text="End Date" />
              <DatePicker 
                className="w-full h-10.5 rounded-xl border-slate-200 text-[13px]" 
                value={endDate}
                onChange={(date) => setEndDate(date)}
              />
            </div>
          </div>

          <div>
            <FormLabel text="Start Time" />
            <TimePicker 
              format="HH:mm" 
              className="w-full h-10.5 rounded-xl border-slate-200 text-[13px]" 
              value={startTime}
              onChange={(time) => setStartTime(time)}
            />
          </div>

          <div>
            <FormLabel text="Weekly Schedule" />
            <div className="flex gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`flex-1 aspect-square max-h-9 flex items-center justify-center text-[11px] font-bold rounded-lg transition-all border ${selectedDays.includes(day) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300'}`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="bg-slate-50/80 rounded-2xl p-4 flex items-center justify-between border border-slate-100 gap-5 ">
          <div className="w-45">
            <FormLabel text="Session Date" />
            <DatePicker 
              className="w-full h-10.5 rounded-xl border-slate-200 text-[13px]" 
              value={selectedDate}
              onChange={(date) => setSelectedDate(date)}
            />
          </div>
          <div className="flex items-center gap-4 ">
            <div className="flex flex-col">
                <FormLabel text="Start" />
                <TimePicker 
                  format="HH:mm" 
                  className="w-25 h-10.5 rounded-xl border-slate-200 text-[13px]" 
                  value={startTime}
                  onChange={(time) => setStartTime(time)}
                />
            </div>
            <div className="flex flex-col">
                <FormLabel text="End" />
                <TimePicker 
                  format="HH:mm" 
                  className="w-25 h-10.5 rounded-xl border-slate-200 text-[13px]" 
                />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
