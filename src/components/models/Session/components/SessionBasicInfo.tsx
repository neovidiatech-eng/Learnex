
import { User, GraduationCap, AlignLeft, BookOpen, Globe, Bell } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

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
  const { register } = useFormContext();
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
          <FormSelect {...register('teacherId')} options={[{ label: 'Fawzi Imad Shaheen...', value: 'Fawzi' }]} />
        </div>
      </div>

      {selectedStudent && (
        <UpfrontPlanCard totalMonths={6} remaining={4} invoices={2} />
      )}

      <div>
        <FormLabel icon={<AlignLeft className="w-3 h-3" />} text="Description" />
        <FormTextarea rows={2} {...register('description')} placeholder="Description..." />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <FormLabel icon={<BookOpen className="w-3 h-3" />} text="Course" />
          <FormSelect {...register('courseId')} options={[{ label: 'Mobile App (Flutter Flow)', value: 'MobileApp' }]} />
        </div>
        <div>
          <FormLabel icon={<Globe className="w-3 h-3" />} text="Language" />
          <FormSelect {...register('language')} options={[{ label: 'English', value: 'English' }]} />
        </div>
      </div>

      <div>
        <FormLabel icon={<Bell className="w-3 h-3" />} text="Notification Time" />
        <FormSelect {...register('notificationTime')} options={[{ label: '10 Minutes Before', value: '10' }]} />
      </div>
    </div>
  );
}
