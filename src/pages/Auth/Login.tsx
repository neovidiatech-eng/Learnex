import { LockOutlined, MailOutlined, EyeOutlined, EyeInvisibleOutlined, LoadingOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getLoginSchema } from '../../lib/schema/LoginSchema';
import type { LoginInput } from "../../lib/schema/LoginSchema";
import { useTranslation } from 'react-i18next';
import { login } from '../../services/AuthService';
import { extractToken } from '../../lib/axios';
import { getFCMToken } from '../../utils/fcmToken';

interface LoginProps {
  onLoginSuccess?: () => void
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const { t } = useTranslation();

  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(getLoginSchema(t)),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = handleFormSubmit(async (data: LoginInput) => {
    try {
      setIsLoading(true);
      setLoginError(null);

      const fcmToken = await getFCMToken();
      const payload: LoginInput = {
        email: data.email,
        password: data.password,
        ...(fcmToken ? { fcmToken } : {}),
      };

      const result = await login(payload);
      const accessToken = extractToken(result, ["access_token", "accessToken", "token", "jwt"]);
      const refreshToken = extractToken(result, ["refresh_token", "refreshToken"]);

      if (accessToken) {
        localStorage.removeItem("access_token");
        sessionStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        sessionStorage.removeItem("refresh_token");

        if (data.rememberMe) {
          localStorage.setItem("access_token", accessToken);
          if (refreshToken) localStorage.setItem("refresh_token", refreshToken);
        } else {
          sessionStorage.setItem("access_token", accessToken);
          if (refreshToken) sessionStorage.setItem("refresh_token", refreshToken);
        }

        onLoginSuccess?.();
        navigate('/dashboard');
      } else {
        setLoginError(result?.message || t('errors.unknown'));
      }
    } catch (error: any) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        t('errors.unknown');
      setLoginError(msg);
    } finally {
      setIsLoading(false);
    }
  });

  return (
    <div className="w-full max-w-md mt-4 px-2 sm:px-4">
      <h1 className="text-[28px] font-bold mb-1 text-[#0A3565]">{t('auth.welcome')}</h1>
      <p className="text-gray-500 pb-5 text-[15px]">{t('auth.signInSubtitle')}</p>

      {loginError && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-[13px] rounded-xl px-4 py-3 mb-4">
          <span className="shrink-0">⚠️</span>
          <span>{loginError}</span>
        </div>
      )}

      <form onSubmit={onSubmit} className="w-full">
        {/* Email Input */}
        <div className="flex flex-col mb-5">
          <label className="text-[#1a1a2e] font-semibold text-[13.5px] mb-1">{t('auth.email')}</label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none">
              <MailOutlined className="text-gray-400 text-[17px]" />
            </div>
            <input
              type="text"
              {...register("email")}
              className="w-full ps-11 pe-4 py-2.5 bg-white border border-gray-200 rounded-[14px] outline-none focus:border-[#0A3565] focus:ring-1 focus:ring-[#0A3565] transition-all text-[14.5px] placeholder:text-gray-400"
              placeholder={t('auth.emailPlaceholder')}
              dir="ltr"
            />
          </div>
          {errors.email && <p className="text-red-500 text-[12px] mt-1">{errors.email.message}</p>}
        </div>

        {/* Password Input */}
        <div className="flex flex-col mb-6">
          <label className="text-[#1a1a2e] font-semibold text-[13.5px] mb-1">{t('auth.password')}</label>
          <div className="relative">
            <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none">
              <LockOutlined className="text-gray-400 text-[17px]" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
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
          {errors.password && <p className="text-red-500 text-[12px] mt-1">{errors.password.message}</p>}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between mb-6">
          <label className="flex items-center gap-2.5 cursor-pointer group select-none">
            <input
              type="checkbox"
              {...register("rememberMe")}
              className="w-4 h-4 rounded border-gray-300 text-[#0A3565] focus:ring-[#0A3565] cursor-pointer accent-[#0A3565]"
            />
            <span className="text-gray-600 text-[14px] font-medium group-hover:text-gray-800 transition-colors">
              {t('auth.rememberMe')}
            </span>
          </label>
          <Link className="text-[#0A3565] font-bold text-[13.5px] hover:text-[#082a52] transition-colors" to="/forgot-password">
            {t('auth.forgotPassword')}
          </Link>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#0A3565] hover:bg-[#082a52] disabled:opacity-70 disabled:cursor-not-allowed text-white h-12 rounded-[14px] text-[15.5px] font-bold transition-all shadow-[0_4px_14px_rgba(10,53,101,0.2)] hover:shadow-[0_6px_20px_rgba(10,53,101,0.3)] flex items-center justify-center gap-2 hover:cursor-pointer"
        >
          {isLoading ? (
            <><LoadingOutlined className="text-[18px]" /> {t('auth.signingIn')}</>
          ) : (
            t('auth.signIn')
          )}
        </button>
      </form>
    </div>
  )
}
