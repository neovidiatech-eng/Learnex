import {
    Calendar,
    Tag,
    ChevronLeft,
    ChevronRight,
    Edit,
    Trash,
    ArrowUpDown,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { type Banners } from '../../../../types/banners';

interface BannerCardProps {
    banner: Banners;
    onEdit?: (banner: Banners) => void;
    onDelete?: (banner: Banners) => void;
    onView?: (banner: Banners) => void;
    onToggleStatus?: (banner: Banners) => void;
    onOrder?: (banner: Banners) => void;
}

export function BannerCard({ banner, onEdit, onDelete, onView, onToggleStatus, onOrder }: BannerCardProps) {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language?.split('-')[0] || 'en';
    const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

    const translation =
        banner.translations?.find((tr) => tr.locale === currentLang) ||
        banner.translations?.[0];

    const title = translation?.title || t('banners.card.untitled', 'Untitled Banner');
    const subtitle = translation?.subtitle || '';
    const buttonText = translation?.buttonText || '';

    let rawImg = banner.imageUrl?.trim() || '';
    if (rawImg.includes('learnx.agro-plus.net')) {
        rawImg = rawImg.replace(/^https?:\/\/learnx\.agro-plus\.net\/?/, '');
    }

    const bannerImgUrl = !rawImg
        ? ''
        : rawImg.startsWith('http://') || rawImg.startsWith('https://')
            ? rawImg
            : rawImg.replace(/^\/+/, '').startsWith('uploads/')
                ? `https://learnx.agro-plus.net/${rawImg.replace(/^\/+/, '')}`
                : `https://learnx.agro-plus.net/uploads/banners/${rawImg.replace(/^\/+/, '')}`;

    return (
        <div
            dir={isRtl ? 'rtl' : 'ltr'}
            onClick={() => onView?.(banner)}
            className="relative w-full min-h-[220px] sm:min-h-[260px] hover:cursor-pointer rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(22,63,95,0.08)] hover:shadow-[0_8px_30px_rgba(22,63,95,0.16)] hover:-translate-y-0.5 transition-all duration-300 group flex items-center"
        >
            {/* Background Image / Fallback */}
            {bannerImgUrl ? (
                <img
                    src={bannerImgUrl}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
            ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#163f5f] via-[#1b4e75] to-[#0f2c42]" />
            )}

            {/* Direction-Aware Dark Gradient Overlay */}
            <div
                className={`absolute inset-0 ${isRtl
                    ? 'bg-gradient-to-l from-black/90 via-black/65 to-black/30'
                    : 'bg-gradient-to-r from-black/90 via-black/65 to-black/30'
                    }`}
            />

            {/* Admin Badges (Positioned opposite to the text to prevent overlap) */}
            <div className={`absolute top-3.5 ${isRtl ? 'left-3.5' : 'right-3.5'} z-20 flex items-center gap-2 flex-wrap`}>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onOrder?.(banner);
                    }}
                    title={t('banners.card.changeOrder', 'Click to change order')}
                    className="px-3 py-1 rounded-full text-[11px] font-semibold bg-black/45 hover:bg-black/60 text-white/95 backdrop-blur-md border border-white/10 flex items-center gap-1.5 shadow-sm transition-all hover:scale-105 cursor-pointer"
                >
                    <ArrowUpDown className="w-3 h-3 text-amber-400" />
                    <span>{t('banners.card.order', { order: banner.order ?? 1, defaultValue: `Order: ${banner.order ?? 1}` })}</span>
                </button>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleStatus?.(banner);
                    }}
                    title={banner.isActive ? t('banners.card.deactivate', 'Click to deactivate') : t('banners.card.activate', 'Click to activate')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide backdrop-blur-md shadow-sm transition-all hover:scale-105 cursor-pointer ${banner.isActive
                        ? 'bg-emerald-500/90 text-white'
                        : 'bg-rose-500/90 text-white'
                        }`}
                >
                    {banner.isActive ? t('common.active', 'Active') : t('common.inactive', 'Inactive')}
                </button>

                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-black/45 text-white/95 backdrop-blur-md border border-white/10 flex items-center gap-1.5 shadow-sm">
                    <Tag className="w-3 h-3 text-amber-400 " />
                    <span>{t(`banners.actionTypes.${banner.actionType}`, banner.actionType)}</span>
                </span>

                <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-black/40 text-white/80 backdrop-blur-md flex items-center gap-1 border border-white/10">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(banner.createdAt).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')}</span>
                </span>
            </div>

            {/* Action buttons (Edit & Delete) */}
            <div className={`absolute bottom-3.5 ${isRtl ? 'left-3.5' : 'right-3.5'} z-20 flex items-center gap-2`}>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit?.(banner);
                    }}
                    className="hover:bg-white/10 hover:cursor-pointer transition-colors bg-gradient-to-r from-[#ea580c] to-[#f97316] w-8 h-8 rounded-full flex items-center justify-center"
                    title={t('banners.card.edit', 'Edit banner')}
                >
                    <Edit className="w-4 h-4 text-white" />
                </button>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete?.(banner);
                    }}
                    className="hover:bg-white/10 hover:cursor-pointer transition-colors bg-gradient-to-r from-[#ea580c] to-[#f97316] w-8 h-8 rounded-full flex items-center justify-center"
                    title={t('banners.card.delete', 'Delete banner')}
                >
                    <Trash className="w-4 h-4 text-white" />
                </button>
            </div>

            {/* Content: Title, Subtitle & Start-Aligned CTA Button */}
            <div className="relative z-10 flex flex-col items-start text-start p-6 sm:p-10 max-w-xl">
                {/* Title */}
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-wide leading-snug drop-shadow-md">
                    {title}
                </h2>

                {/* Subtitle */}
                {subtitle && (
                    <p className="text-xs sm:text-sm text-gray-200 mt-2 font-medium max-w-md leading-relaxed drop-shadow">
                        {subtitle}
                    </p>
                )}

                {/* Orange Call To Action Button - Aligned with the start of the text */}
                {(buttonText || banner.actionType) && (
                    <div className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#f97316] hover:from-[#c2410c] hover:to-[#ea580c] text-white font-bold text-xs sm:text-sm shadow-lg hover:shadow-orange-500/30 transition-all duration-300 flex items-center gap-2 cursor-pointer self-start">
                        <span>{buttonText || t('banners.card.defaultCta', 'Learn More')}</span>
                        {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </div>
                )}
            </div>
        </div>
    );
}
