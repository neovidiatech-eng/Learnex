
import { User, GraduationCap, AlignLeft, BookOpen, Globe, Bell } from 'lucide-react';

import { FormLabel } from '../../../ui/Form/FormLabel';
import { FormSelect } from '../../../ui/Form/FormSelect';
import { FormTextarea } from '../../../ui/Form/FormTextarea';
import { UpfrontPlanCard } from './UpfrontPlanCard';

interface SessionBasicInfoProps {
  sessionType: string;
  selectedStudent: string;
  setSelectedStudent: (student: string) => void;
}

export function SessionBasicInfo({ sessionType, selectedStudent, setSelectedStudent }: SessionBasicInfoProps) {
  if (sessionType !== 'Batch') return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <FormLabel icon={<User className="w-3 h-3" />} text="Student" />
          <FormSelect 
            value={selectedStudent} 
            onChange={(e) => setSelectedStudent(e.target.value)}
            options={[
              { label: 'Select Student...', value: '' },
              { label: 'Talia Mohamed El Sayed...', value: 'Talia' }
            ]} 
          />
        </div>
        <div>
          <FormLabel icon={<GraduationCap className="w-3 h-3" />} text="Instructor" />
          <FormSelect options={[{ label: 'Fawzi Imad Shaheen...' }]} />
        </div>
      </div>

      {selectedStudent && (
        <UpfrontPlanCard totalMonths={6} remaining={4} invoices={2} />
      )}

      <div>
        <FormLabel icon={<AlignLeft className="w-3 h-3" />} text="Description" />
        <FormTextarea rows={2} placeholder="Description..." defaultValue="tessssssssssssssssssssssssssssssssssssss" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <FormLabel icon={<BookOpen className="w-3 h-3" />} text="Course" />
          <FormSelect options={[{ label: 'Mobile App (Flutter Flow)' }]} />
        </div>
        <div>
          <FormLabel icon={<Globe className="w-3 h-3" />} text="Language" />
          <FormSelect options={[{ label: 'English' }]} />
        </div>
      </div>

      <div>
        <FormLabel icon={<Bell className="w-3 h-3" />} text="Notification Time" />
        <FormSelect options={[{ label: '10 Minutes Before' }]} />
      </div>
    </div>
  );
}
