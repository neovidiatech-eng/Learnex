import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from 'antd';
import type { GetProps } from 'antd';
import { useTranslation } from 'react-i18next';

export default function VerifyOTP() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState(60);
  const [otp, setOtp] = useState('');

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [timeLeft]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/reset-password');
  };

  const handleResend = () => {
    if (timeLeft > 0) return;
    setTimeLeft(60);
  };

  const onChange: GetProps<typeof Input.OTP>['onChange'] = (text) => {
    setOtp(text);
  };

  return (
    <div className="w-full max-w-md mt-4 px-2 sm:px-4">
      <h1 className="text-[28px] font-bold mb-1 text-[#0A3565]">{t('auth.verifyOtpTitle')}</h1>
      <p className="text-gray-500 pb-8 text-[15px]">{t('auth.verifyOtpSubtitle')}</p>
      
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex justify-center mb-8" dir="ltr">
          <Input.OTP 
            length={6} 
            size="large"
            value={otp}
            onChange={onChange}
            className="custom-otp"
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-[#0A3565] hover:bg-[#082a52] text-white h-12 rounded-[14px] text-[15.5px] font-bold transition-all shadow-[0_4px_14px_rgba(10,53,101,0.2)] hover:shadow-[0_6px_20px_rgba(10,53,101,0.3)] cursor-pointer"
        >
          {t('auth.verify')}
        </button>
        
        <div className="mt-8 text-center text-[13.5px]">
          <button 
            type="button" 
            onClick={handleResend}
            disabled={timeLeft > 0}
            className={`font-semibold transition-colors ${
              timeLeft > 0 
                ? 'text-gray-400 cursor-not-allowed' 
                : 'text-[#0A3565] hover:underline cursor-pointer'
            }`}
          >
            {timeLeft > 0 
              ? `${t('auth.resendCode')} (00:${timeLeft.toString().padStart(2, '0')})` 
              : t('auth.resendCode')
            }
          </button>
        </div>
      </form>
    </div>
  )
}
