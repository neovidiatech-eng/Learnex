import { Link, Video, FileImage, FileText, VideoIcon } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

import { FormLabel } from '../../../ui/Form/FormLabel';
import { FormInput } from '../../../ui/Form/FormInput';
import { FormTextarea } from '../../../ui/Form/FormTextarea';

interface SessionLinksProps {
  sessionType: string;
  platform: string;
  setPlatform: (platform: string) => void;
}

export function SessionLinks({ sessionType, platform, setPlatform }: SessionLinksProps) {
  const { register } = useFormContext();
  return (
    <div className="space-y-6 mt-6">
      <div>
        <FormLabel icon={<Link className="w-3 h-3" />} text="Meeting Link" />
        <FormInput type="text" {...register('meetingLink')} placeholder="https://..." className="bg-slate-50/80" />
      </div>

      {sessionType === 'Single' && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <FormLabel icon={<Video className="w-3 h-3" />} text="Video URL" />
            <FormInput type="text" {...register('videoUrl')} placeholder="https://..." className="bg-slate-50/80" />
          </div>
          <div>
            <FormLabel icon={<FileImage className="w-3 h-3" />} text="Slides URL" />
            <FormInput type="text" {...register('slidesUrl')} placeholder="Presentation URL..." className="bg-slate-50/80 placeholder:text-slate-400" />
          </div>
        </div>
      )}

      <div>
        <FormLabel icon={<FileText className="w-3 h-3" />} text="Notes" />
        <FormTextarea rows={3} {...register('notes')} placeholder="Notes..." />
      </div>

      <div>
        <FormLabel text="Meeting Platform" />
        <div className="flex gap-3">
          <button 
            onClick={() => setPlatform('Zoom')}
            className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-[13px] font-bold transition-all border ${platform === 'Zoom' ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
          >
            <Video className="w-4 h-4" /> Zoom
          </button>
          <button 
            onClick={() => setPlatform('Google Meet')}
            className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-[13px] font-bold transition-all border ${platform === 'Google Meet' ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
          >
            <VideoIcon className="w-4 h-4" /> Google Meet
          </button>
        </div>
      </div>
    </div>
  );
}
