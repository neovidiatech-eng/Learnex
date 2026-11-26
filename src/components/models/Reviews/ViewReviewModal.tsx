import { Star, X, Loader2, AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ApiReviewItem, ReviewType } from "../../../types/reviews";
import { useGetReviewById } from "../../../features/admin/hooks/useReviews";

const getInitials = (name: string) => {
  return (name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

export interface ViewReviewModalProps {
  isOpen?: boolean;
  reviewId?: string | null;
  type?: ReviewType;
  review?: ApiReviewItem | null;
  onClose?: () => void;
}

export default function ViewReviewModal({
  isOpen = true,
  reviewId,
  type,
  review: initialReview,
  onClose,
}: ViewReviewModalProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const activeId = reviewId || initialReview?.id || null;

  const {
    data: responseData,
    isLoading,
    isError,
  } = useGetReviewById(activeId, type, Boolean(isOpen && activeId));

  if (!isOpen) return null;

  const rawData: any = responseData?.data;
  const fetchedReview: ApiReviewItem | null =
    (rawData && typeof rawData === "object" && (rawData.review || rawData.item))
      ? rawData.review || rawData.item
      : rawData || null;

  const review: ApiReviewItem | null = fetchedReview || initialReview || null;

  if (isLoading && !review) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
        <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-10 flex flex-col items-center justify-center gap-4 z-10 border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#163f5f]">
            <Loader2 className="w-6 h-6 animate-spin text-[#163f5f]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">{t('reviews.loadingReview', 'Loading Review Details')}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('reviews.fetchingReview', 'Fetching latest review data...')}</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError && !review) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
        <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-8 flex flex-col items-center justify-center gap-4 z-10 border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">{t('reviews.failedLoad', 'Failed to Load Review')}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('reviews.failedLoadDesc', 'Unable to retrieve review details from server.')}</p>
          </div>
          <button
            onClick={onClose}
            className="mt-2 px-5 py-2 text-xs font-bold text-[#163f5f] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            {t('common.close', 'Close')}
          </button>
        </div>
      </div>
    );
  }

  if (!review) return null;

  const student = (review as any).student;
  const studentName = student?.fullName || t('reviews.student', 'Student');
  const studentEmail = student?.email || "";
  const initials = getInitials(studentName);

  const course = (review as any).course;
  const courseTitle = course
    ? course?.name ||
      course?.translations?.find((tr: any) => tr.locale === (isRtl ? 'ar' : 'en'))?.title ||
      course?.translations?.[0]?.title ||
      course?.title ||
      (typeof course === "string" ? course : t('reviews.course', 'Course'))
    : null;

  const teacher = (review as any).teacher || (review as any).course?.teacher;
  const teacherName =
    teacher?.user?.fullName ||
    teacher?.fullName ||
    (typeof teacher === "string" ? teacher : null);

  const commentText = review.comment || t('reviews.noComment', 'No review text provided.');

  const dateStr = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "-";

  const isHidden = review.isHidden;

  const getRatingLabel = (rating: number) => {
    if (rating === 5) return t('reviews.excellent', 'Excellent');
    if (rating >= 4) return t('reviews.veryGood', 'Very Good');
    if (rating >= 3) return t('reviews.average', 'Average');
    return t('reviews.needsImprovement', 'Needs Improvement');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-112.5 flex flex-col overflow-hidden z-10 border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <h3 className="text-[16px] font-bold text-[#163f5f]">{t('reviews.viewTitle', 'Review Details')}</h3>
            {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-400" />}
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={t('common.close', 'Close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-sm font-bold shrink-0">
              {initials}
            </div>
            <div className="flex flex-col min-w-0">
              <h4 className="text-[14px] font-bold text-[#163f5f] leading-tight truncate">
                {studentName}
              </h4>
              {studentEmail && (
                <span className="text-[11px] text-[#8b9ab0] truncate">{studentEmail}</span>
              )}
              <span className="text-[12px] font-medium text-[#8b9ab0] mt-0.5">
                {dateStr}
              </span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-y-5 gap-x-4">
            {courseTitle && (
              <div>
                <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">{t('reviews.course', 'Course')}</p>
                <p className="text-[13px] font-semibold text-[#163f5f] break-words">{courseTitle}</p>
              </div>
            )}
            {teacherName && (
              <div>
                <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">{t('reviews.teacher', 'Teacher')}</p>
                <p className="text-[13px] font-semibold text-[#163f5f] break-words">{teacherName}</p>
              </div>
            )}

            <div className="col-span-2">
              <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">{t('reviews.rating', 'Rating')}</p>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
                <span className="text-[13px] font-bold text-[#163f5f]">
                  {review.rating} / 5
                </span>
                <span className="text-xs text-[#8b9ab0] ms-1">
                  ({getRatingLabel(review.rating)})
                </span>
              </div>
            </div>

            <div className="col-span-2">
              <p className="text-[12px] font-medium text-[#8b9ab0] mb-2">{t('reviews.comment', 'Review Comment')}</p>
              <div className="bg-[#f8fafc] rounded-xl p-4 border border-slate-100">
                <p className="text-[13px] font-medium text-[#4a6680] leading-relaxed whitespace-pre-wrap">
                  {commentText}
                </p>
              </div>
            </div>

            <div className="col-span-2">
              <p className="text-[12px] font-medium text-[#8b9ab0] mb-1">{t('reviews.visibilityStatus', 'Visibility Status')}</p>
              <div className="inline-flex">
                {isHidden ? (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-600 border border-amber-200 text-[12px] font-bold">
                    {t('reviews.hidden', 'Hidden')}
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-lg bg-[#e2f5ed] text-[#1aa06d] text-[12px] font-bold border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]">
                    {t('reviews.visible', 'Visible (Published)')}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-[13px] font-bold text-[#4a6680] hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
          >
            {t('common.close', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
}
