import { LockOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function ResetPassword() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="w-full max-w-md mt-4 px-2 sm:px-4">
      <h1 className="text-[28px] font-bold mb-1 text-[#0A3565]">{t('auth.resetPasswordTitle')}</h1>
      <p className="text-gray-500 pb-8 text-[15px]">{t('auth.resetPasswordSubtitle')}</p>
      
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex flex-col mb-5">
          <label className="text-[#1a1a2e] font-semibold text-[13.5px] mb-1">{t('auth.newPassword')}</label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none">
              <LockOutlined className="text-gray-400 text-[17px]" />
            </div>
            <input 
              type={showPassword ? "text" : "password"}
              required
              className="w-full ps-11 pe-11 py-2.5 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400 tracking-widest"
              placeholder={t('auth.passwordPlaceholder')}
              dir="ltr"
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 end-0 pe-4 flex items-center text-gray-400 hover:text-[#0A3565] transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOutlined className="text-[17px]" /> : <EyeInvisibleOutlined className="text-[17px]" />}
            </button>
          </div>
        </div>
        
        <div className="flex flex-col mb-8">
          <label className="text-[#1a1a2e] font-semibold text-[13.5px] mb-1">{t('auth.confirmPassword')}</label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none">
              <LockOutlined className="text-gray-400 text-[17px]" />
            </div>
            <input 
              type={showConfirmPassword ? "text" : "password"}
              required
              className="w-full ps-11 pe-11 py-2.5 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400 tracking-widest"
              placeholder={t('auth.passwordPlaceholder')}
              dir="ltr"
            />
            <button 
              type="button" 
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 end-0 pe-4 flex items-center text-gray-400 hover:text-[#0A3565] transition-colors cursor-pointer"
            >
              {showConfirmPassword ? <EyeOutlined className="text-[17px]" /> : <EyeInvisibleOutlined className="text-[17px]" />}
            </button>
          </div>
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-[#0A3565] hover:bg-[#082a52] text-white h-12 rounded-[14px] text-[15.5px] font-bold transition-all shadow-[0_4px_14px_rgba(10,53,101,0.2)] hover:shadow-[0_6px_20px_rgba(10,53,101,0.3)] cursor-pointer"
        >
          {t('auth.resetPasswordBtn')}
        </button>
      </form>
    </div>
  )
}
