import { X, Award, CheckCircle2, QrCode, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useGetCertificateById } from "../../features/admin/hooks/useCertificates";
import { type CertificateItem, type Certificates } from "../../types/certificates";

export type CertificateModalData = CertificateItem;

interface ViewCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate?: CertificateItem | Certificates | null;
}

export default function ViewCertificateModal({
  isOpen,
  onClose,
  certificate,
}: ViewCertificateModalProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl" || i18n.language?.startsWith("ar");

  const { data: fetchedCertificate, isLoading } = useGetCertificateById(
    certificate?.id,
    isOpen && Boolean(certificate?.id)
  );

  if (!isOpen || !certificate) return null;

  const certSource = fetchedCertificate || certificate;

  const activeCertificate: CertificateModalData | null = certSource
    ? "studentName" in certSource
      ? certSource
      : {
          id: certSource.id,
          studentName: certSource.student?.user?.fullName || "Student",
          studentEmail: certSource.student?.user?.email || "",
          courseName:
            (certSource as any).course?.name ||
            (certSource as any).course?.title ||
            (certSource as any).course?.translations?.find?.((t: any) => t.locale === (i18n.language?.startsWith("ar") ? "ar" : "en"))?.title ||
            (certSource as any).course?.translations?.[0]?.title ||
            "—",
          courseType: certSource.courseType === "teacher_course" ? "Teacher Course" : "Course",
          achievedAt: certSource.achivedAt || (certSource as any).achievedAt || (certSource as any).createdAt || "",
          instructorName:
            (certSource as any).course?.teacher?.user?.fullName ||
            (certSource as any).course?.teacher?.fullName ||
            (certSource as any).course?.instructor?.fullName ||
            "—",
          grade: (certSource as any).grade,
        }
    : null;

  if (!activeCertificate) return null;

  const formattedDate = activeCertificate.achievedAt
    ? new Date(activeCertificate.achievedAt).toLocaleDateString(isRtl ? "ar-EG" : "en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "—";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" dir={isRtl ? "rtl" : "ltr"}>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        className="relative bg-white rounded-3xl shadow-2xl shadow-slate-900/20 w-full max-w-2xl overflow-hidden z-10 border border-slate-100 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#163f5f]">
                {t("modals.viewCertificate.title", "Certificate Details")}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Card Canvas */}
        <div className="p-6 bg-slate-50/50">
          {isLoading && !certificate ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="text-xs text-gray-400">{t("common.loading", "Loading...")}</span>
            </div>
          ) : (
            <div className="relative bg-white rounded-2xl border-4 border double border-[#163f5f]/20 p-8 shadow-sm flex flex-col items-center text-center">
              {/* Corner Decorative Ornaments */}
              <div className="absolute top-2 start-2 w-4 h-4 border-t-2 border-s-2 border-[#163f5f]" />
              <div className="absolute top-2 end-2 w-4 h-4 border-t-2 border-e-2 border-[#163f5f]" />
              <div className="absolute bottom-2 start-2 w-4 h-4 border-b-2 border-s-2 border-[#163f5f]" />
              <div className="absolute bottom-2 end-2 w-4 h-4 border-b-2 border-e-2 border-[#163f5f]" />

              {/* Platform Brand */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-black tracking-widest uppercase text-[#f37f25]">
                  LEARNIX ACADEMY
                </span>
              </div>

              <h2 className="text-2xl font-serif font-bold text-[#163f5f] tracking-wide mb-1">
                {t("modals.viewCertificate.completionTitle", "Certificate of Completion")}
              </h2>
              <p className="text-xs text-[#8b9ab0] italic mb-6">
                {t("modals.viewCertificate.presentedTo", "This is proudly presented to")}
              </p>

              {/* Student Name */}
              <h3 className="text-2xl font-bold text-[#1a1a2e] border-b-2 border-[#f37f25]/40 pb-2 px-6 mb-4">
                {activeCertificate.studentName}
              </h3>

              {/* Course Details */}
              <p className="text-xs text-[#4a6680] max-w-md leading-relaxed mb-6">
                {t("modals.viewCertificate.body", "for successfully completing the course")}
                <span className="block font-bold text-sm text-[#163f5f] mt-1">
                  {activeCertificate.courseName}
                </span>
              </p>

              {/* Certificate Footer / Metadata */}
              <div className="w-full grid grid-cols-3 items-end pt-4 border-t border-gray-100 text-xs">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 border-b border-gray-400 mb-1" />
                  <span className="font-semibold text-gray-700">
                    {activeCertificate.instructorName || t("courseDetails.instructor", "Instructor")}
                  </span>
                  <span className="text-[10px] text-gray-400">{t("modals.viewCertificate.instructorSig", "Instructor Signature")}</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-600 mb-1 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                    {t("modals.viewCertificate.verified", "Verified")}
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <QrCode className="w-8 h-8 text-[#163f5f] mb-1" />
                  <span className="text-[10px] text-gray-400 font-mono">
                    {formattedDate}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-white border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            {t("common.close", "Close")}
          </button>
        </div>
      </div>
    </div>
  );
}
