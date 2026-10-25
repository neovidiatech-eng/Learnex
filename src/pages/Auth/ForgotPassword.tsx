import { MailOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/verify-otp');
  };

  return (
    <div className="w-full max-w-md mt-4 px-2 sm:px-4">
      <h1 className="text-[28px] font-bold mb-1 text-[#0A3565]">{t('auth.forgotPasswordTitle')}</h1>
      <p className="text-gray-500 pb-8 text-[15px]">{t('auth.forgotPasswordSubtitle')}</p>
      
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex flex-col mb-8">
          <label className="text-[#1a1a2e] font-semibold text-[13.5px] mb-1">{t('auth.email')}</label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none">
              <MailOutlined className="text-gray-400 text-[17px]" />
            </div>
            <input 
              type="email"
              required
              className="w-full ps-11 pe-4 py-2.5 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400"
              placeholder={t('auth.emailPlaceholder')}
              dir="ltr"
            />
          </div>
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-[#0A3565] hover:bg-[#082a52] text-white h-12 rounded-[14px] text-[15.5px] font-bold transition-all shadow-[0_4px_14px_rgba(10,53,101,0.2)] hover:shadow-[0_6px_20px_rgba(10,53,101,0.3)] cursor-pointer"
        >
          {t('auth.sendOtp')}
        </button>
        
        <div className="mt-8 text-center text-[13.5px]">
          <Link to="/" className="text-[#0A3565] hover:underline font-semibold flex items-center justify-center gap-1.5">
            <svg className={isRtl ? 'rotate-180' : ''} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            {t('auth.backToLogin')}
          </Link>
        </div>
      </form>
    </div>
  )
}
