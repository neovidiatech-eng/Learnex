import { User, Activity, AlertCircle, Clock, X, DollarSign, Wallet, FileText, CreditCard, UserCheck, Check, Loader2, ExternalLink, Award, BookOpen, ShieldAlert, Image as ImageIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useRequestById } from "../../../features/admin/hooks/useRequests";
import { baseURL } from "../../../const";

export interface RequestData {
    id?: string;
    teacher?: string;
    student?: string;
    type?: string;
    priority?: string;
    status?: string;
    created?: string;
    assignedTo?: string;
    amount?: string;
    method?: string;
    account?: string;
    date?: string;
    description?: string;
}

interface ViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    requestedData?: RequestData | null;
    requestId?: string | null;
    onApprove?: (id: string) => void;
    onReject?: (id: string) => void;
}

export default function ViewModal({
    isOpen,
    onClose,
    requestedData,
    requestId,
    onApprove,
    onReject
}: ViewModalProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const activeId = requestId || requestedData?.id;
    const { data: requestDetailsResponse, isLoading } = useRequestById(
        requestId,
        isOpen && Boolean(requestId)
    );

    if (!isOpen || (!requestedData && !requestId)) return null;

    const fetchedItem = (requestDetailsResponse as any)?.data?.request ?? (requestDetailsResponse as any)?.data ?? requestDetailsResponse;

    const cleanBase = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
    const resolveAssetUrl = (url?: string | null) => {
        if (!url || typeof url !== "string") return null;
        const trimmed = url.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
        return `${cleanBase}/${trimmed.replace(/^\/+/, "")}`;
    };

    const rawType = (fetchedItem?.type || requestedData?.type || "").toUpperCase().replace(/\s+/g, "_");
    const displayId = fetchedItem?.code || fetchedItem?.id || requestedData?.id;
    const actionId = fetchedItem?.id || requestId || activeId;
    const teacherName = fetchedItem?.requesterRole === 'TEACHER' || (!requestedData?.student && fetchedItem?.requester?.fullName)
        ? (fetchedItem?.requester?.fullName || requestedData?.teacher)
        : requestedData?.teacher;
    const studentName = fetchedItem?.requesterRole === 'STUDENT'
        ? (fetchedItem?.requester?.fullName || requestedData?.student)
        : requestedData?.student;
    const status = fetchedItem?.status || requestedData?.status;
    const priority = fetchedItem?.priority || requestedData?.priority;
    const type = fetchedItem?.type ? fetchedItem.type.replace(/_/g, ' ') : requestedData?.type;
    const createdDate = fetchedItem?.createdAt
        ? new Date(fetchedItem.createdAt).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US')
        : (requestedData?.created || requestedData?.date);
    const assignedTo = fetchedItem?.requesterRole || requestedData?.assignedTo;

    const details = (fetchedItem?.details as any) || {};
    const amount = details.amount ? (String(details.amount).startsWith('$') ? details.amount : `$${details.amount}`) : requestedData?.amount;
    const method = details.method || requestedData?.method;
    const account = details.account || requestedData?.account;
    const description = details.description || details.bio || details.headline || requestedData?.description;
    const cvUrl = resolveAssetUrl(details.cvUrl);
    const linkedinUrl = details.linkedinUrl;
    const experienceYears = details.experienceYears;
    const rejectionReason = fetchedItem?.rejectionReason;

    // Type-specific fields (Item 1 & Item 3)
    const profileReviewStatus = details.profileReviewStatus || fetchedItem?.profileReviewStatus;
    const changedFields: string[] = Array.isArray(details.changedFields) ? details.changedFields : [];
    const currency = details.currency || "EGP";

    const reportTeacherName = details.teacherName || teacherName;
    const reportStudentName = details.studentName || studentName;
    const reportReasonCategory = details.reasonCategory;
    const reportReason = details.reason;
    const reportImageUrl = resolveAssetUrl(details.imageUrl);

    const certName = details.certificateName || details.title || details.name;
    const certIssuer = details.issuingOrganization || details.issuer || details.organization;
    const certFileUrl = resolveAssetUrl(details.certificateUrl || details.fileUrl || details.documentUrl || details.imageUrl);

    const courseName = details.courseName || details.title || details.name;
    const courseContent = details.content || details.description;
    const coursePrice = details.price ?? details.amount;
    const courseCurrency = details.currency || "$";

    const isPending = status?.toUpperCase() === 'PENDING';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-[16px] font-bold text-slate-900">{t('requests.viewTitle', 'Request Details')}</h2>
                                {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />}
                            </div>
                            <p className="text-[13px] font-medium text-slate-500">{t('requests.viewSubtitle', 'View complete request information below.')}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                        {/* Top Details Card */}
                        <div className="bg-primary/3 border border-primary/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5">
                            <div className="flex flex-row items-center gap-3">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">
                                    {displayId ? (displayId.startsWith("REQ-") ? displayId : `REQ-${displayId}`) : "-"}
                                </h3>
                            </div>
                            {status && (
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                                    status.toUpperCase() === 'APPROVED'
                                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                        : status.toUpperCase() === 'REJECTED'
                                        ? 'bg-red-50 text-red-600 border border-red-200'
                                        : 'bg-amber-50 text-amber-600 border border-amber-200'
                                }`}>
                                    {status}
                                </span>
                            )}
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Teacher or Student */}
                            {(teacherName || studentName) && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">
                                            {teacherName ? t('requests.teacher', 'Teacher') : t('requests.student', 'Student')}
                                        </p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">
                                            {teacherName || studentName}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Status */}
                            {status && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                                        <Activity className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('common.status', 'Status')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{status}</p>
                                    </div>
                                </div>
                            )}

                            {/* Priority */}
                            {priority && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                                        <AlertCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('requests.priority', 'Priority')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{priority}</p>
                                    </div>
                                </div>
                            )}

                            {/* Amount */}
                            {amount && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('requests.amount', 'Amount')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{amount}</p>
                                    </div>
                                </div>
                            )}

                            {/* Method */}
                            {method && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500 shrink-0">
                                        <Wallet className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('requests.method', 'Method')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{method}</p>
                                    </div>
                                </div>
                            )}

                            {/* Account */}
                            {account && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                                        <CreditCard className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('requests.account', 'Account / Wallet')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{account}</p>
                                    </div>
                                </div>
                            )}

                            {/* Created / Date */}
                            {createdDate && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center text-sky-500 shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('common.date', 'Date')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{createdDate}</p>
                                    </div>
                                </div>
                            )}

                            {/* Assigned To / Role */}
                            {assignedTo && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                                        <UserCheck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('requests.roleAssigned', 'Role / Assigned')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{assignedTo}</p>
                                    </div>
                                </div>
                            )}

                            {/* Type */}
                            {type && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-500 shrink-0">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('common.type', 'Type')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{type}</p>
                                    </div>
                                </div>
                            )}

                            {/* Experience Years */}
                            {experienceYears !== undefined && (
                                <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider mb-0.5">{t('requests.experience', 'Experience')}</p>
                                        <p className="text-[14px] font-bold text-[#1a1a2e]">{t('requests.experienceYears', { count: experienceYears, defaultValue: `${experienceYears} Years` })}</p>
                                    </div>
                                </div>
                            )}

                            {/* CV Url Link */}
                            {cvUrl && (
                                <div className="col-span-1 sm:col-span-2 bg-blue-50/50 border border-blue-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-5 h-5 text-primary" />
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider">{t('requests.cv', 'Curriculum Vitae (CV)')}</p>
                                            <p className="text-[13px] font-semibold text-primary">{t('requests.attachedDoc', 'Attached Document')}</p>
                                        </div>
                                    </div>
                                    <a
                                        href={cvUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
                                    >
                                        <span>{t('requests.viewDoc', 'View Document')}</span>
                                        <ExternalLink className="w-3.5 h-3.5 rtl:rotate-180" />
                                    </a>
                                </div>
                            )}

                            {/* LinkedIn URL */}
                            {linkedinUrl && (
                                <div className="col-span-1 sm:col-span-2 bg-indigo-50/40 border border-indigo-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <User className="w-5 h-5 text-indigo-600" />
                                        <div>
                                            <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider">{t('requests.linkedin', 'LinkedIn Profile')}</p>
                                            <p className="text-[13px] font-semibold text-indigo-700 truncate max-w-xs">{linkedinUrl}</p>
                                        </div>
                                    </div>
                                    <a
                                        href={linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-600 bg-white border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
                                    >
                                        <span>{t('requests.visitProfile', 'Visit Profile')}</span>
                                        <ExternalLink className="w-3.5 h-3.5 rtl:rotate-180" />
                                    </a>
                                </div>
                            )}

                            {/* Rejection Reason */}
                            {rejectionReason && (
                                <div className="col-span-1 sm:col-span-2 bg-red-50/70 border border-red-200 rounded-2xl p-4 flex flex-col gap-1.5 shadow-sm">
                                    <p className="text-[11px] font-semibold text-red-600 uppercase tracking-wider flex items-center gap-1.5">
                                        <AlertCircle className="w-3.5 h-3.5" />
                                        {t('requests.rejectionReason', 'Rejection Reason')}
                                    </p>
                                    <p className="text-[13px] font-medium text-red-700">{rejectionReason}</p>
                                </div>
                            )}

                            {/* PROFILE_UPDATE: changedFields diff */}
                            {rawType === 'PROFILE_UPDATE' && (
                                <div className="col-span-1 sm:col-span-2 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="text-[12px] font-bold text-primary uppercase tracking-wider">
                                            {isRtl ? "التعديلات المطلوبة على الملف الشخصي" : "Requested Profile Changes"}
                                        </p>
                                        {profileReviewStatus && (
                                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                                                {profileReviewStatus}
                                            </span>
                                        )}
                                    </div>
                                    {changedFields.length === 0 ? (
                                        <p className="text-xs text-slate-500 font-medium">
                                            {isRtl ? "مفيش تعديل مستني" : "No pending changes"}
                                        </p>
                                    ) : (
                                        <div className="flex flex-col gap-3">
                                            {changedFields.map((field) => {
                                                const cap = field.charAt(0).toUpperCase() + field.slice(1);
                                                const currentVal = details[`current${cap}`] ?? details[field];
                                                const pendingVal = details[`pending${cap}`];
                                                const isImage = field === 'profilePhoto' || field === 'coverPhoto';
                                                const isCv = field === 'cvUrl';
                                                const isVideo = field === 'introVideoUrl';
                                                const isPrice = field === 'sessionPrice50Min';

                                                const renderVal = (val: any) => {
                                                    if (val === null || val === undefined || val === '') {
                                                        return <span className="text-slate-400 italic">{isRtl ? "غير محدد" : "Empty"}</span>;
                                                    }
                                                    if (isImage) {
                                                        const imgSrc = resolveAssetUrl(String(val));
                                                        return imgSrc ? (
                                                            <a href={imgSrc} target="_blank" rel="noopener noreferrer" className="inline-block mt-1">
                                                                <img src={imgSrc} alt={field} className="w-20 h-20 rounded-xl object-cover border border-slate-200" />
                                                            </a>
                                                        ) : String(val);
                                                    }
                                                    if (isCv) {
                                                        const docSrc = resolveAssetUrl(String(val));
                                                        return docSrc ? (
                                                            <a href={docSrc} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary font-semibold underline">
                                                                <FileText className="w-3.5 h-3.5" />
                                                                <span>{isRtl ? "عرض السيرة الذاتية" : "View CV"}</span>
                                                                <ExternalLink className="w-3 h-3" />
                                                            </a>
                                                        ) : String(val);
                                                    }
                                                    if (isVideo) {
                                                        const vidSrc = resolveAssetUrl(String(val));
                                                        return vidSrc ? (
                                                            <video src={vidSrc} controls className="w-full max-h-48 rounded-xl mt-1 bg-black" />
                                                        ) : String(val);
                                                    }
                                                    if (isPrice) {
                                                        return <span className="font-bold">{val} {currency}</span>;
                                                    }
                                                    return <span className="whitespace-pre-line break-words">{String(val)}</span>;
                                                };

                                                return (
                                                    <div key={field} className="bg-white border border-slate-200/80 rounded-xl p-3 flex flex-col gap-1.5">
                                                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{field}</span>
                                                        <div className="text-xs text-slate-600 flex flex-col gap-0.5">
                                                            <span className="text-[11px] text-slate-400">{isRtl ? "الحالي:" : "Current:"}</span>
                                                            <div>{renderVal(currentVal)}</div>
                                                        </div>
                                                        <div className="text-xs text-[#1a1a2e] pt-1.5 border-t border-slate-100 flex flex-col gap-0.5">
                                                            <span className="text-[11px] text-amber-600 font-semibold">{isRtl ? "المعلّق:" : "Pending:"}</span>
                                                            <div>{renderVal(pendingVal)}</div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* TEACHER_BLOCK / TEACHER_REPORT */}
                            {(rawType === 'TEACHER_BLOCK' || rawType === 'TEACHER_REPORT') && (
                                <div className="col-span-1 sm:col-span-2 bg-rose-50/40 border border-rose-200/80 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                                    <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wider">
                                        <ShieldAlert className="w-4 h-4" />
                                        <span>{rawType === 'TEACHER_BLOCK' ? (isRtl ? "تفاصيل حظر المعلم" : "Teacher Block Details") : (isRtl ? "تفاصيل البلاغ عن المعلم" : "Teacher Report Details")}</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                        {reportTeacherName && (
                                            <div className="bg-white rounded-xl p-3 border border-rose-100">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "المعلم" : "Teacher"}</p>
                                                <p className="font-bold text-[#1a1a2e]">{reportTeacherName}</p>
                                            </div>
                                        )}
                                        {reportStudentName && (
                                            <div className="bg-white rounded-xl p-3 border border-rose-100">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "الطالب" : "Student"}</p>
                                                <p className="font-bold text-[#1a1a2e]">{reportStudentName}</p>
                                            </div>
                                        )}
                                        {reportReasonCategory && (
                                            <div className="bg-white rounded-xl p-3 border border-rose-100 sm:col-span-2">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "التصنيف" : "Category"}</p>
                                                <p className="font-bold text-[#1a1a2e]">{reportReasonCategory}</p>
                                            </div>
                                        )}
                                        {reportReason && (
                                            <div className="bg-white rounded-xl p-3 border border-rose-100 sm:col-span-2">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "السبب" : "Reason"}</p>
                                                <p className="text-[#1a1a2e] whitespace-pre-line">{reportReason}</p>
                                            </div>
                                        )}
                                    </div>
                                    {reportImageUrl && (
                                        <div className="bg-white rounded-xl p-3 border border-rose-100">
                                            <p className="text-[11px] text-slate-400 font-semibold mb-2 flex items-center gap-1.5">
                                                <ImageIcon className="w-3.5 h-3.5" />
                                                <span>{isRtl ? "الصورة المرفقة" : "Attached Image"}</span>
                                            </p>
                                            <a href={reportImageUrl} target="_blank" rel="noopener noreferrer" className="block">
                                                <img src={reportImageUrl} alt="Report evidence" className="w-full max-h-72 object-contain rounded-xl border border-slate-100 bg-slate-50" />
                                            </a>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* VERIFICATION */}
                            {rawType === 'VERIFICATION' && (
                                <div className="col-span-1 sm:col-span-2 bg-emerald-50/40 border border-emerald-200/80 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                                    <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                                        <Award className="w-4 h-4" />
                                        <span>{isRtl ? "بيانات الشهادة والتوثيق" : "Certificate Verification Details"}</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                        {certName && (
                                            <div className="bg-white rounded-xl p-3 border border-emerald-100">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "اسم الشهادة" : "Certificate Name"}</p>
                                                <p className="font-bold text-[#1a1a2e]">{certName}</p>
                                            </div>
                                        )}
                                        {certIssuer && (
                                            <div className="bg-white rounded-xl p-3 border border-emerald-100">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "جهة الإصدار" : "Issuing Organization"}</p>
                                                <p className="font-bold text-[#1a1a2e]">{certIssuer}</p>
                                            </div>
                                        )}
                                    </div>
                                    {certFileUrl && (
                                        <div className="bg-white rounded-xl p-3 border border-emerald-100 flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                                                <span className="text-xs font-semibold text-[#1a1a2e] truncate">
                                                    {isRtl ? "ملف الشهادة المرفق" : "Certificate Document"}
                                                </span>
                                            </div>
                                            <a
                                                href={certFileUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors shrink-0"
                                            >
                                                <span>{isRtl ? "فتح الملف" : "Open File"}</span>
                                                <ExternalLink className="w-3.5 h-3.5 rtl:rotate-180" />
                                            </a>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* COURSE_APPROVAL */}
                            {rawType === 'COURSE_APPROVAL' && (
                                <div className="col-span-1 sm:col-span-2 bg-indigo-50/40 border border-indigo-200/80 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                                    <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider">
                                        <BookOpen className="w-4 h-4" />
                                        <span>{isRtl ? "بيانات الدورة المطلوب اعتمادها" : "Course Approval Details"}</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                        {courseName && (
                                            <div className="bg-white rounded-xl p-3 border border-indigo-100">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "اسم الدورة" : "Course Name"}</p>
                                                <p className="font-bold text-[#1a1a2e]">{courseName}</p>
                                            </div>
                                        )}
                                        {coursePrice !== undefined && (
                                            <div className="bg-white rounded-xl p-3 border border-indigo-100">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "السعر" : "Price"}</p>
                                                <p className="font-bold text-[#1a1a2e]">{coursePrice} {courseCurrency}</p>
                                            </div>
                                        )}
                                        {courseContent && (
                                            <div className="bg-white rounded-xl p-3 border border-indigo-100 sm:col-span-2">
                                                <p className="text-[11px] text-slate-400 font-semibold mb-0.5">{isRtl ? "محتوى / وصف الدورة" : "Course Content / Description"}</p>
                                                <p className="text-[#1a1a2e] whitespace-pre-line">{courseContent}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Description */}
                            {description && (
                                <div className="col-span-1 sm:col-span-2 bg-white border border-gray-100 rounded-2xl p-4 flex flex-col gap-2 shadow-sm">
                                    <p className="text-[11px] font-semibold text-[#8b9ab0] uppercase tracking-wider">{t('common.description', 'Description')}</p>
                                    <p className="text-[14px] font-medium text-[#1a1a2e] whitespace-pre-line">{description}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex items-center justify-between gap-3 bg-white mt-auto shrink-0">
                        {isPending && (onApprove || onReject) ? (
                            <div className="flex items-center gap-2">
                                {onApprove && actionId && (
                                    <button
                                        type="button"
                                        onClick={() => onApprove(actionId)}
                                        className="px-4 py-2 text-[13px] font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                                    >
                                        <Check className="w-4 h-4" />
                                        <span>{t('requests.approve', 'Approve')}</span>
                                    </button>
                                )}
                                {onReject && actionId && (
                                    <button
                                        type="button"
                                        onClick={() => onReject(actionId)}
                                        className="px-4 py-2 text-[13px] font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                                    >
                                        <X className="w-4 h-4" />
                                        <span>{t('requests.reject', 'Reject')}</span>
                                    </button>
                                )}
                            </div>
                        ) : <div />}

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            {t('common.close', 'Close')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}