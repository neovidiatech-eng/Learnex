import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../../../components/ui/LanguageSwitcher';

export default function AuthLayout() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

  const stats = [
    {
      value: "2.5K+",
      label: t('auth.fluentLearners'),
    },
    {
      value: "48",
      label: t('auth.nativeTutors'),
    },
    {
      value: "12",
      label: t('auth.languages'),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
      {/* Hero Branding Section */}
      <section className="relative bg-[#0A3565] flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background: `
            repeating-radial-gradient(
              circle at center,
              transparent 0px,
              transparent 38px,
              rgba(255,255,255,.30) 40px
            )
            `,
          }}
        />
        <div className="relative mx-auto max-w-7xl px-8 sm:px-10 py-12 flex-1 flex flex-col justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white p-2 shadow-md">
              <img src="/LEARNEX Visual identity.png" alt="logo" className="h-full w-full object-contain" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-wide">Learnex</h2>
          </div>

          <div className="my-12 max-w-xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {t('auth.heroTitle1')}
              <br />
              {t('auth.heroTitle2')}
              <br />
              {t('auth.heroTitle3')}
            </h1>

            <p className="pt-6 text-sm sm:text-base text-gray-300 max-w-md leading-relaxed">
              {t('auth.heroSubtitle')}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white/10 py-4 px-3 text-center backdrop-blur-sm border border-white/10"
              >
                <h3 className="text-2xl font-bold text-white">{item.value}</h3>
                <p className="mt-2 text-xs text-gray-300 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Content Section */}
      <section className="relative flex flex-col justify-center items-center p-6 sm:p-12 bg-gray-50">
        <div className={`absolute top-6 ${isRtl ? 'left-6' : 'right-6'} z-10`}>
          <LanguageSwitcher />
        </div>
        <div className="w-full max-w-md flex flex-col items-center">
          <Outlet />
        </div>
      </section>
    </div>
  );
}
