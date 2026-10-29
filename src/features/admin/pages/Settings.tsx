import { useState, useEffect, useRef } from 'react';
import {
    Save,
    ChevronRight,
    GraduationCap,
    Shield,
    FileText,
    Clock,
    Globe,
    Upload,
    Sliders,
    Building2,
    Share2,
    ImageIcon,
    BadgePercent,
    Coins
} from 'lucide-react';
import { message } from 'antd';
import type { Settings, SettingsTranslation, UpdateAppInfoPayload, AppInfoData, CommissionPayload } from '../../../types/settings';
import {
    useSettings,
    useUpdatePageContent,
    useAppInfo,
    useUpdateAppInfo,
    useGetCommission,
    useUpdateCommission
} from '../hooks/useSettings';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import { useTranslation } from 'react-i18next';

export default function Settings() {
    const { t, i18n } = useTranslation();
    const [selectedLocale, setSelectedLocale] = useState<'ar' | 'en'>(() => {
        return i18n.language?.startsWith('ar') ? 'ar' : 'en';
    });

    useEffect(() => {
        const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en';
        setSelectedLocale(lang);
    }, [i18n.language]);

    const { data, isLoading, isError, error } = useSettings(1, 10, '', selectedLocale);
    const { data: appInfoResponse, isLoading: isAppInfoLoading } = useAppInfo();
    const updatePageMutation = useUpdatePageContent();
    const updateAppInfoMutation = useUpdateAppInfo();
    const { data: commission, isLoading: isCommissionLoading } = useGetCommission();
    const updateCommissionMutation = useUpdateCommission();

    // Active Tab: 'app-info' for Platform Info & Logo, 'commission', or a Page ID for CMS pages
    const [activeTab, setActiveTab] = useState<string>('');

    // CMS Pages state
    const [pages, setPages] = useState<Settings[]>([]);

    // Platform Info state
    const [appInfoForm, setAppInfoForm] = useState<UpdateAppInfoPayload>({
        appName: '',
        appVersion: '',
        aboutUs: '',
        facebookUrl: '',
        instaUrl: '',
        websiteUrl: '',
        copyright: '',
    });
    const [commissionData, setCommissionData] = useState<CommissionPayload>({
        commissionType: "FIXED",
        commissionValue: '',
    });
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (data?.data?.pages && data.data.pages.length > 0) {
            setPages(data.data.pages);
            setActiveTab((current) => {
                if (!current || (current !== 'app-info' && current !== 'commission' && !data.data.pages.some((p) => p.id === current))) {
                    return data.data.pages[0].id;
                }
                return current;
            });
        }
    }, [data]);

    // Sync App Info
    useEffect(() => {
        if (!appInfoResponse) return;

        const d: AppInfoData = (appInfoResponse.data || appInfoResponse) as AppInfoData;
        if (!d) return;

        const trans =
            d.translations?.find((t) => t.locale === selectedLocale) ||
            d.translations?.find((t) => t.locale === 'ar') ||
            d.translations?.find((t) => t.locale === 'en') ||
            d.translations?.[0];

        setAppInfoForm({
            appName: trans?.appName || d.appName || '',
            appVersion: d.appVersion || '',
            aboutUs: trans?.aboutUs || d.aboutUs || '',
            facebookUrl: d.facebookUrl || '',
            instaUrl: d.instaUrl || '',
            websiteUrl: d.websiteUrl || '',
            copyright: trans?.copyright || d.copyright || '',
        });

        setLogoFile((currentFile) => {
            if (!currentFile) {
                const rawLogo = d.logoUrl || d.logo_url;
                if (rawLogo && typeof rawLogo === 'string') {
                    const cleanUrl =
                        rawLogo.startsWith('http') || rawLogo.startsWith('blob:') || rawLogo.startsWith('data:')
                            ? rawLogo
                            : `/${rawLogo.replace(/^\/+/, '')}`;
                    setLogoPreview(cleanUrl);
                }
            }
            return currentFile;
        });
    }, [appInfoResponse, selectedLocale]);

    // Sync Commission
    useEffect(() => {
        if (!commission) return;
        const d = (commission as any).data || commission;
        if (d?.commissionType) {
            setCommissionData({
                commissionType: d.commissionType,
                commissionValue: d.commissionValue !== undefined && d.commissionValue !== null ? String(d.commissionValue) : '',
            });
        }
    }, [commission]);

    const activePage = pages.find((p) => p.id === activeTab);
    const activeTranslation: SettingsTranslation | undefined =
        activePage?.translations?.find((t) => t.locale === selectedLocale);

    const getTabIcon = (page?: Settings) => {
        if (!page) return <FileText className="w-3.5 h-3.5 shrink-0" />;
        if (page.type === 'TEACHER') return <GraduationCap className="w-3.5 h-3.5 shrink-0" />;
        if (page.type === 'GENERAL' || page.slug.includes('privacy')) return <Shield className="w-3.5 h-3.5 shrink-0" />;
        return <FileText className="w-3.5 h-3.5 shrink-0" />;
    };

    const getStaticPageTitle = (page?: Settings) => {
        if (!page) return '';
        const activeAppLang = i18n.language?.startsWith('ar') ? 'ar' : 'en';

        // 1. If page translations have a title matching current app language:
        const trans = page.translations?.find((tr) => tr.locale === activeAppLang);
        if (trans?.title && trans.title.trim()) {
            return trans.title;
        }

        // 2. Fallbacks for known slugs:
        if (page.slug === 'teacher-terms') {
            return t('settings.teacherTerms');
        }
        if (page.slug.includes('privacy')) {
            return t('settings.privacyPolicy');
        }
        if (page.slug === 'terms' || page.slug.includes('terms')) {
            return t('settings.termsOfService');
        }

        // 3. Fallback to any existing translation title (if in Arabic) or formatted slug:
        const anyTrans = page.translations?.find((tr) => tr.title && tr.title.trim());
        if (anyTrans?.title && activeAppLang === 'ar') {
            return anyTrans.title;
        }

        return page.slug
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());
    };

    const handleFieldChange = (field: 'title' | 'content', value: string) => {
        if (!activePage) return;

        setPages((prevPages) =>
            prevPages.map((page): Settings => {
                if (page.id !== activePage.id) return page;

                const currentTranslations = page.translations ? [...page.translations] : [];
                const transIndex = currentTranslations.findIndex(
                    (t) => t.locale === selectedLocale
                );

                if (transIndex >= 0) {
                    currentTranslations[transIndex] = {
                        ...currentTranslations[transIndex],
                        [field]: value,
                    };
                } else {
                    currentTranslations.push({
                        id: '',
                        locale: selectedLocale,
                        title: field === 'title' ? value : '',
                        content: field === 'content' ? value : '',
                        [field]: value,
                    });
                }

                return {
                    ...page,
                    translations: currentTranslations,
                };
            })
        );
    };

    const handleAppInfoChange = (field: keyof UpdateAppInfoPayload, value: string) => {
        setAppInfoForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setLogoFile(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const handleCommissionValueChange = (rawVal: string) => {
        if (rawVal === '') {
            setCommissionData((prev) => ({ ...prev, commissionValue: '' }));
            return;
        }

        const val = rawVal.replace(',', '.');

        if (commissionData.commissionType === 'PERCENTAGE') {
            // Allows: 0..99 with optional dot and up to 2 decimal places, or 100 with optional decimal zeros, or leading dot
            const percentageRegex = /^((100(\.0{0,2})?)|([0-9]{1,2}(\.[0-9]{0,2})?)|.)$/;
            if (percentageRegex.test(val)) {
                setCommissionData((prev) => ({ ...prev, commissionValue: val }));
            }
        } else {
            // Fixed amount: positive number with optional dot and up to 2 decimal places, or leading dot
            const fixedRegex = /^(\d+(\.\d{0,2})?|\.)$/;
            if (fixedRegex.test(val)) {
                setCommissionData((prev) => ({ ...prev, commissionValue: val }));
            }
        }
    };

    const isPending =
        updatePageMutation.isPending ||
        updateAppInfoMutation.isPending ||
        updateCommissionMutation.isPending;

    const handleSave = () => {
        if (activeTab === 'commission') {
            const val = commissionData.commissionValue?.trim();
            if (!val || val === '.') {
                message.warning(t("settings.commissionRequired"));
                return;
            }

            const num = parseFloat(val);
            if (isNaN(num)) {
                message.warning(t("settings.invalidCommissionValue"));
                return;
            }

            if (commissionData.commissionType === 'PERCENTAGE') {
                if (num < 0 || num > 100) {
                    message.warning(t("settings.invalidPercentage"));
                    return;
                }
            } else {
                if (num < 0) {
                    message.warning(t("settings.invalidFixedAmount"));
                    return;
                }
            }

            updateCommissionMutation.mutate(
                {
                    commissionType: commissionData.commissionType,
                    commissionValue: val,
                },
                {
                    onSuccess: () => {
                        message.success(t("settings.savedSuccess"));
                    },
                    onError: (err) => {
                        const axiosErr = err as { response?: { data?: { message?: string; error?: string } } };
                        const errorMsg =
                            axiosErr.response?.data?.message ||
                            axiosErr.response?.data?.error ||
                            err.message ||
                            t("settings.saveError");
                        message.error(errorMsg);
                    },
                }
            );
            return;
        }

        if (activeTab === 'app-info') {
            updateAppInfoMutation.mutate(
                {
                    ...appInfoForm,
                    logo_url: logoFile || undefined,
                },
                {
                    onSuccess: () => {
                        setLogoFile(null);
                        message.success(t("settings.savedSuccess"));
                    },
                    onError: (err) => {
                        const axiosErr = err as { response?: { data?: { message?: string; error?: string } } };
                        const errorMsg =
                            axiosErr.response?.data?.message ||
                            axiosErr.response?.data?.error ||
                            err.message ||
                            t("settings.saveError");
                        message.error(errorMsg);
                    },
                }
            );
            return;
        }

        if (!activePage) return;

        const currentTrans =
            activePage.translations?.find((t) => t.locale === selectedLocale) ||
            (activePage.translations && activePage.translations.length > 0 ? activePage.translations[0] : undefined);

        const titleToSave = currentTrans?.title?.trim() || '';
        const contentToSave = currentTrans?.content?.trim() || '';

        if (!titleToSave) {
            message.warning(t("settings.pageTitleRequired"));
            return;
        }

        if (!contentToSave) {
            message.warning(t("settings.pageContentRequired"));
            return;
        }

        updatePageMutation.mutate(
            {
                slug: activePage.slug,
                data: {
                    title: titleToSave,
                    content: contentToSave,
                    locale: selectedLocale,
                },
            },
            {
                onSuccess: (res) => {
                    message.success(t("settings.savedSuccess"));
                    if (res?.data) {
                        setPages((prevPages) =>
                            prevPages.map((p) => (p.slug === activePage.slug ? { ...p, ...res.data } : p))
                        );
                    }
                },
                onError: (err) => {
                    const axiosErr = err as { response?: { data?: { message?: string; error?: string } } };
                    const errorMsg =
                        axiosErr.response?.data?.message ||
                        axiosErr.response?.data?.error ||
                        err.message ||
                        t("settings.saveError");
                    message.error(errorMsg);
                },
            }
        );
    };

    if (isLoading && pages.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[300px] w-full">
                <LoadingSpinner />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                {t("settings.saveError")}: {error?.message || ''}
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 w-full max-w-5xl animate-in fade-in duration-200">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold text-[#163f5f] tracking-tight leading-tight">{t("settings.title")}</h1>
                    <p className="text-[12px] text-[#8b9ab0] mt-0.5 font-normal">
                        {t("settings.subtitle")}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleSave}
                    disabled={isPending}
                    className="bg-[#163f5f] hover:bg-[#1a4d74] hover:-translate-y-0.5 text-white px-4 py-1.5 rounded-[10px] text-[13px] font-semibold transition-all cursor-pointer duration-200 flex items-center gap-2 self-start sm:self-auto shadow-[0_2px_8px_rgba(22,63,95,0.15)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    <Save className="w-3.5 h-3.5" />
                    <span>{isPending ? t("settings.saving") : t("settings.saveChanges")}</span>
                </button>
            </div>

            {/* Main Two-Column Layout */}
            <div className="flex flex-col md:flex-row items-start gap-4 w-full">
                {/* Left Column: Sidebar Navigation Tabs */}
                <div className="w-full md:w-56 shrink-0 bg-white rounded-xl border border-gray-100 p-1.5 shadow-[0_2px_10px_rgba(22,63,95,0.02)]">
                    <div className="flex flex-col gap-1">
                        {/* Tab 1: Platform & App Info */}
                        <button
                            type="button"
                            onClick={() => setActiveTab('app-info')}
                            className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-[12.5px] font-medium transition-all text-start cursor-pointer ${activeTab === 'app-info'
                                    ? 'bg-[#163f5f]/10 text-[#163f5f] font-semibold'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <div className="flex items-center gap-2.5 truncate">
                                <span className={activeTab === 'app-info' ? 'text-[#163f5f]' : 'text-gray-400'}>
                                    <Sliders className="w-3.5 h-3.5 shrink-0" />
                                </span>
                                <span className="truncate">{t("settings.platformInfo")}</span>
                            </div>
                            {activeTab === 'app-info' && (
                                <ChevronRight className="w-3.5 h-3.5 text-[#163f5f] shrink-0 ms-1.5 rtl:rotate-180" />
                            )}
                        </button>

                        {/* Tab 2: Commission Settings */}
                        <button
                            type="button"
                            onClick={() => setActiveTab('commission')}
                            className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-[12.5px] font-medium transition-all text-start cursor-pointer ${activeTab === 'commission'
                                ? 'bg-[#163f5f]/10 text-[#163f5f] font-semibold'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <div className="flex items-center gap-2.5 truncate">
                                <span className={activeTab === 'commission' ? 'text-[#163f5f]' : 'text-gray-400'}>
                                    <BadgePercent className="w-3.5 h-3.5 shrink-0" />
                                </span>
                                <span className="truncate">{t("settings.commission")}</span>
                            </div>
                            {activeTab === 'commission' && (
                                <ChevronRight className="w-3.5 h-3.5 text-[#163f5f] shrink-0 ms-1.5 rtl:rotate-180" />
                            )}
                        </button>

                        {/* Static Pages Heading */}
                        {pages.length > 0 && (
                            <div className="px-3 pt-2.5 pb-1 text-[10.5px] font-semibold tracking-wider text-gray-400 uppercase border-t border-gray-100 mt-1">
                                {t("settings.staticPages")}
                            </div>
                        )}

                        {/* CMS Static Pages */}
                        {pages.map((page) => {
                            const isActive = activeTab === page.id;

                            return (
                                <button
                                    key={page.id}
                                    type="button"
                                    onClick={() => setActiveTab(page.id)}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-[12.5px] font-medium transition-all text-start cursor-pointer ${isActive
                                            ? 'bg-[#163f5f]/10 text-[#163f5f] font-semibold'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <div className="flex items-center gap-2.5 truncate">
                                        <span className={isActive ? 'text-[#163f5f]' : 'text-gray-400'}>
                                            {getTabIcon(page)}
                                        </span>
                                        <span className="truncate">
                                            {getStaticPageTitle(page)}
                                        </span>
                                    </div>

                                    {isActive && (
                                        <ChevronRight className="w-3.5 h-3.5 text-[#163f5f] shrink-0 ms-1.5 rtl:rotate-180" />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Right Column: Content Card */}
                <div className="flex-1 w-full bg-white rounded-xl border border-gray-100 p-4 sm:p-5 shadow-[0_2px_10px_rgba(22,63,95,0.02)] flex flex-col gap-4">
                    {/* VIEW 1: Platform & App Info Form */}
                    {activeTab === 'app-info' ? (
                        isAppInfoLoading && !appInfoResponse ? (
                            <div className="flex items-center justify-center min-h-[300px] w-full">
                                <LoadingSpinner />
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {/* Card Top Title Row */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                                    <div className="flex items-center gap-2 text-gray-800">
                                        <span className="text-[#163f5f]">
                                            <Building2 className="w-4 h-4" />
                                        </span>
                                        <h2 className="text-[14px] font-semibold tracking-tight text-gray-800">
                                            {t("settings.platformInfo")}
                                        </h2>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        {/* Language Switcher */}
                                        <div className="flex items-center bg-[#f1f5f9] p-0.5 rounded-lg border border-gray-200/80">
                                            <button
                                                type="button"
                                                onClick={() => setSelectedLocale('ar')}
                                                className={`px-3 py-1 text-[11.5px] font-medium rounded-md transition-all cursor-pointer ${
                                                    selectedLocale === 'ar'
                                                        ? 'bg-white text-[#163f5f] font-bold shadow-xs'
                                                        : 'text-gray-500 hover:text-gray-800'
                                                }`}
                                            >
                                                العربية (AR)
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setSelectedLocale('en')}
                                                className={`px-3 py-1 text-[11.5px] font-medium rounded-md transition-all cursor-pointer ${
                                                    selectedLocale === 'en'
                                                        ? 'bg-white text-[#163f5f] font-bold shadow-xs'
                                                        : 'text-gray-500 hover:text-gray-800'
                                                }`}
                                            >
                                                English (EN)
                                            </button>
                                        </div>

                                        {(appInfoResponse?.data?.updatedAt || (appInfoResponse as any)?.updatedAt) && (
                                            <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                                                <Clock className="w-3 h-3 text-gray-400" />
                                                <span>
                                                    {t("common.date")}:{' '}
                                                    <span className="text-gray-600 font-medium">
                                                        {new Date(
                                                            (appInfoResponse?.data?.updatedAt || (appInfoResponse as any)?.updatedAt)!
                                                        ).toLocaleDateString(undefined, {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric'
                                                        })}
                                                    </span>
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* App Logo Section */}
                                <div className="flex flex-col gap-2 p-3.5 rounded-lg bg-[#f8fafc] border border-gray-100">
                                    <label className="text-[11.5px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <ImageIcon className="w-3.5 h-3.5 text-[#163f5f]" />
                                        {t("settings.platformLogo")}
                                    </label>
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-lg border border-gray-200 bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
                                            {logoPreview ? (
                                                <img
                                                    src={logoPreview}
                                                    alt="Platform Logo"
                                                    className="w-full h-full object-contain p-1"
                                                />
                                            ) : (
                                                <Building2 className="w-7 h-7 text-gray-300" />
                                            )}
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleLogoSelect}
                                                accept="image/*"
                                                className="hidden"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => fileInputRef.current?.click()}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 hover:border-[#163f5f] hover:text-[#163f5f] text-gray-700 rounded-lg text-[11.5px] font-medium transition-all cursor-pointer shadow-xs"
                                            >
                                                <Upload className="w-3 h-3" />
                                                <span>{logoFile ? t("settings.changeLogo") : t("settings.uploadLogo")}</span>
                                            </button>
                                            <span className="text-[10.5px] text-gray-400">
                                                {logoFile ? logoFile.name : t("settings.logoSpecs")}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Main Form Fields */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    {/* App Name */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[11.5px] font-semibold text-gray-600">
                                            {t("settings.appName")}
                                        </label>
                                        <input
                                            type="text"
                                            value={appInfoForm.appName || ''}
                                            onChange={(e) => handleAppInfoChange('appName', e.target.value)}
                                            placeholder="e.g. Learnix"
                                            className="w-full h-9 px-3 text-[12.5px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                        />
                                    </div>

                                    {/* App Version */}
                                    <div className="flex flex-col gap-1">
                                        <label className="text-[11.5px] font-semibold text-gray-600">
                                            {t("settings.appVersion")}
                                        </label>
                                        <input
                                            type="text"
                                            value={appInfoForm.appVersion || ''}
                                            onChange={(e) => handleAppInfoChange('appVersion', e.target.value)}
                                            placeholder="e.g. 1.0.0"
                                            className="w-full h-9 px-3 text-[12.5px] font-mono bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                        />
                                    </div>
                                </div>

                                {/* Social & Web Links */}
                                <div className="flex flex-col gap-2.5">
                                    <label className="text-[11.5px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <Share2 className="w-3.5 h-3.5 text-[#163f5f]" />
                                        {t("settings.socialLinks")}
                                    </label>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {/* Website URL */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-[10.5px] font-medium text-gray-500">{t("settings.websiteUrl")}</label>
                                            <div className="relative flex items-center">
                                                <Globe className="w-3.5 h-3.5 text-gray-400 absolute start-2.5 pointer-events-none" />
                                                <input
                                                    type="url"
                                                    value={appInfoForm.websiteUrl || ''}
                                                    onChange={(e) => handleAppInfoChange('websiteUrl', e.target.value)}
                                                    placeholder="https://example.com"
                                                    className="w-full h-9 ps-8 pe-3 text-[12px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                                />
                                            </div>
                                        </div>

                                        {/* Facebook URL */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-[10.5px] font-medium text-gray-500">{t("settings.facebookUrl")}</label>
                                            <input
                                                type="url"
                                                value={appInfoForm.facebookUrl || ''}
                                                onChange={(e) => handleAppInfoChange('facebookUrl', e.target.value)}
                                                placeholder="https://facebook.com/..."
                                                className="w-full h-9 px-3 text-[12px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                            />
                                        </div>

                                        {/* Instagram URL */}
                                        <div className="flex flex-col gap-1">
                                            <label className="text-[10.5px] font-medium text-gray-500">{t("settings.instaUrl")}</label>
                                            <input
                                                type="url"
                                                value={appInfoForm.instaUrl || ''}
                                                onChange={(e) => handleAppInfoChange('instaUrl', e.target.value)}
                                                placeholder="https://instagram.com/..."
                                                className="w-full h-9 px-3 text-[12px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* About Us */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-[11.5px] font-semibold text-gray-600">
                                        {t("settings.aboutUs")}
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={appInfoForm.aboutUs || ''}
                                        onChange={(e) => handleAppInfoChange('aboutUs', e.target.value)}
                                        placeholder={t("settings.aboutUsPlaceholder")}
                                        className="w-full p-3 text-[12.5px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800 leading-relaxed resize-y font-sans"
                                    />
                                </div>

                                {/* Copyright */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-[11.5px] font-semibold text-gray-600">
                                        {t("settings.copyright")}
                                    </label>
                                    <input
                                        type="text"
                                        value={appInfoForm.copyright || ''}
                                        onChange={(e) => handleAppInfoChange('copyright', e.target.value)}
                                        placeholder="All rights reserved © 2026"
                                        className="w-full h-9 px-3 text-[12.5px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                    />
                                </div>
                            </div>
                        )
                    ) : activeTab === 'commission' ? (
                        /* VIEW 3: Commission Form */
                        isCommissionLoading && !commission ? (
                            <div className="flex items-center justify-center min-h-[300px] w-full">
                                <LoadingSpinner />
                            </div>
                        ) : (
                            <div className="flex flex-col gap-5">
                                {/* Card Top Title Row */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                                    <div className="flex items-center gap-2.5 text-gray-800">
                                        <div className="w-8 h-8 rounded-lg bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center shrink-0">
                                            <BadgePercent className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <h2 className="text-[14px] font-semibold tracking-tight text-gray-800">
                                                {t("settings.commissionSettings")}
                                            </h2>
                                            <p className="text-[11.5px] text-gray-400 font-normal m-0">
                                                {t("settings.commissionDesc")}
                                            </p>
                                        </div>
                                    </div>

                                    {(commission?.data?.updatedAt || (commission as any)?.updatedAt) && (
                                        <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                                            <Clock className="w-3 h-3 text-gray-400" />
                                            <span>
                                                {t("common.date")}:{' '}
                                                <span className="text-gray-600 font-medium">
                                                    {new Date(
                                                        (commission?.data?.updatedAt || (commission as any)?.updatedAt)!
                                                    ).toLocaleDateString(undefined, {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric'
                                                    })}
                                                </span>
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Commission Settings Body */}
                                <div className="flex flex-col gap-4">
                                    {/* 1. Commission Type Selector */}
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[12px] font-semibold text-gray-700">
                                            {t("settings.commissionType")}
                                        </label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                                            {/* Percentage Option */}
                                            <div
                                                onClick={() =>
                                                    setCommissionData((prev) => ({
                                                        ...prev,
                                                        commissionType: 'PERCENTAGE',
                                                    }))
                                                }
                                                className={`flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                                                    commissionData.commissionType === 'PERCENTAGE'
                                                        ? 'border-[#163f5f] bg-[#163f5f]/5 shadow-xs'
                                                        : 'border-gray-200/90 bg-[#f8fafc] hover:border-gray-300'
                                                }`}
                                            >
                                                <div
                                                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                                                        commissionData.commissionType === 'PERCENTAGE'
                                                            ? 'bg-[#163f5f] text-white'
                                                            : 'bg-white border border-gray-200 text-gray-500'
                                                    }`}
                                                >
                                                    %
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[13px] font-bold text-gray-800">
                                                        {t("settings.percentage")}
                                                    </span>
                                                    <span className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                                                        {t("settings.percentageDesc")}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Fixed Option */}
                                            <div
                                                onClick={() =>
                                                    setCommissionData((prev) => ({
                                                        ...prev,
                                                        commissionType: 'FIXED',
                                                    }))
                                                }
                                                className={`flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                                                    commissionData.commissionType === 'FIXED'
                                                        ? 'border-[#163f5f] bg-[#163f5f]/5 shadow-xs'
                                                        : 'border-gray-200/90 bg-[#f8fafc] hover:border-gray-300'
                                                }`}
                                            >
                                                <div
                                                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                                                        commissionData.commissionType === 'FIXED'
                                                            ? 'bg-[#163f5f] text-white'
                                                            : 'bg-white border border-gray-200 text-gray-500'
                                                    }`}
                                                >
                                                    <Coins className="w-4 h-4" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[13px] font-bold text-gray-800">
                                                        {t("settings.fixed")}
                                                    </span>
                                                    <span className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                                                        {t("settings.fixedDesc")}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 2. Commission Value Input with Regex */}
                                    <div className="flex flex-col gap-1.5 max-w-md">
                                        <label className="text-[12px] font-semibold text-gray-700 flex items-center justify-between">
                                            <span>{t("settings.commissionValue")}</span>
                                            <span className="text-[11px] text-[#163f5f] font-medium">
                                                {commissionData.commissionType === 'PERCENTAGE'
                                                    ? t("settings.rangePercent")
                                                    : t("settings.fixedAmount")}
                                            </span>
                                        </label>
                                        <div className="relative flex items-center">
                                            <input
                                                type="text"
                                                inputMode="decimal"
                                                value={commissionData.commissionValue || ''}
                                                onChange={(e) => handleCommissionValueChange(e.target.value)}
                                                placeholder={t("settings.commissionValuePlaceholder")}
                                                className="w-full h-10 ps-3 pe-14 text-[13px] font-semibold bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                            />
                                            <div className="absolute end-3 text-xs font-bold text-gray-400 select-none pointer-events-none">
                                                {commissionData.commissionType === 'PERCENTAGE'
                                                    ? '%'
                                                    : (i18n.language?.startsWith('ar') ? 'ج.م' : 'EGP')}
                                            </div>
                                        </div>
                                        <span className="text-[11px] text-gray-400 leading-normal">
                                            {commissionData.commissionType === 'PERCENTAGE'
                                                ? t("settings.percentageNote")
                                                : t("settings.fixedNote")}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )
                    ) : (
                        /* VIEW 2: CMS Static Page Form */
                        <div className="flex flex-col gap-4">
                            {/* Card Top Title Row */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                                <div className="flex items-center gap-2 text-gray-800">
                                    <span className="text-[#163f5f]">{getTabIcon(activePage)}</span>
                                    <h2 className="text-[14px] font-semibold tracking-tight text-gray-800">
                                        {activeTranslation?.title || getStaticPageTitle(activePage)}
                                    </h2>
                                </div>

                                <div className="flex items-center gap-3">
                                    {/* Language Switcher */}
                                    <div className="flex items-center bg-[#f1f5f9] p-0.5 rounded-lg border border-gray-200/80">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedLocale('ar')}
                                            className={`px-3 py-1 text-[11.5px] font-medium rounded-md transition-all cursor-pointer ${
                                                selectedLocale === 'ar'
                                                    ? 'bg-white text-[#163f5f] font-bold shadow-xs'
                                                    : 'text-gray-500 hover:text-gray-800'
                                            }`}
                                        >
                                            العربية (AR)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedLocale('en')}
                                            className={`px-3 py-1 text-[11.5px] font-medium rounded-md transition-all cursor-pointer ${
                                                selectedLocale === 'en'
                                                    ? 'bg-white text-[#163f5f] font-bold shadow-xs'
                                                    : 'text-gray-500 hover:text-gray-800'
                                            }`}
                                        >
                                            English (EN)
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                                        <Clock className="w-3 h-3 text-gray-400" />
                                        <span>
                                            {t("common.date")}:{' '}
                                            <span className="text-gray-600 font-medium">
                                                {activePage?.updatedAt
                                                    ? new Date(activePage.updatedAt).toLocaleDateString(undefined, {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric'
                                                    })
                                                    : '—'}
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Form Fields */}
                            <div className="flex flex-col gap-3.5">
                                {/* Page Title */}
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[11.5px] font-semibold text-gray-600">
                                            {t("settings.pageTitle")} ({selectedLocale === 'ar' ? 'العربية' : 'English'})
                                        </label>
                                        <span className="text-[10.5px] text-gray-400">
                                            Locale: <span className="uppercase font-semibold text-[#163f5f]">{selectedLocale}</span>
                                        </span>
                                    </div>
                                    <input
                                        type="text"
                                        dir={selectedLocale === 'ar' ? 'rtl' : 'ltr'}
                                        value={activeTranslation?.title ?? ''}
                                        onChange={(e) => handleFieldChange('title', e.target.value)}
                                        placeholder={t("settings.pageTitlePlaceholder")}
                                        className="w-full max-w-md h-9 px-3 text-[12.5px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800"
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[11.5px] font-semibold text-gray-600">
                                            {t("settings.pageSlug")}
                                        </label>
                                        <span className="text-[10px] text-gray-400 font-normal">{t("settings.fixedRouteIdentifier")}</span>
                                    </div>
                                    <input
                                        type="text"
                                        value={activePage?.slug ?? ''}
                                        readOnly
                                        disabled
                                        className="w-full max-w-md h-9 px-3 text-[12.5px] font-mono bg-gray-100/70 border border-gray-200 text-gray-500 rounded-lg cursor-not-allowed select-all"
                                    />
                                </div>

                                {/* Policy Category (Type) */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-[11.5px] font-semibold text-gray-600">
                                        {t("common.type")}
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <span
                                            className={`px-3 py-1 rounded-lg text-[11px] font-semibold border ${
                                                activePage?.type === 'TEACHER'
                                                    ? 'bg-[#163f5f]/10 text-[#163f5f] border-[#163f5f]/25 shadow-xs'
                                                    : 'bg-[#f8fafc] text-gray-400 border-gray-200/80'
                                            }`}
                                        >
                                            TEACHER
                                        </span>
                                        <span
                                            className={`px-3 py-1 rounded-lg text-[11px] font-semibold border ${
                                                activePage?.type === 'GENERAL'
                                                    ? 'bg-[#163f5f]/10 text-[#163f5f] border-[#163f5f]/25 shadow-xs'
                                                    : 'bg-[#f8fafc] text-gray-400 border-gray-200/80'
                                            }`}
                                        >
                                            GENERAL
                                        </span>
                                    </div>
                                </div>

                                {/* Page Content */}
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[11.5px] font-semibold text-gray-600">
                                            {t("settings.pageContent")} ({selectedLocale === 'ar' ? 'العربية' : 'English'})
                                        </label>
                                        <span className="text-[10.5px] text-gray-400">
                                            {(activeTranslation?.content || '').length} {t("settings.characters")}
                                        </span>
                                    </div>
                                    <textarea
                                        rows={8}
                                        dir={selectedLocale === 'ar' ? 'rtl' : 'ltr'}
                                        value={activeTranslation?.content ?? ''}
                                        onChange={(e) => handleFieldChange('content', e.target.value)}
                                        placeholder={t("settings.pageContentPlaceholder")}
                                        className="w-full p-3 text-[12.5px] bg-[#f8fafc] border border-gray-200/90 rounded-lg outline-none focus:border-[#163f5f] focus:bg-white transition-all text-gray-800 leading-relaxed resize-y font-sans"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
