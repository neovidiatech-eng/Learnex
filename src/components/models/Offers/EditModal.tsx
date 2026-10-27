import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import type { OfferFormValues } from "../../../lib/schema/OffersSchema";
import OfferSchema from "../../../lib/schema/OffersSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Activity,
    BookOpen,
    Calendar,
    ChartNoAxesGantt,
    Edit,
    GraduationCap,
    ListSortDescending,
    Percent,
    Users,
    X
} from "lucide-react";
import { DatePicker, Select, message } from 'antd';
import dayjs from 'dayjs';
import { useTranslation } from "react-i18next";
import { useStudents } from "../../../features/admin/hooks/useStudents";
import { useTeachers } from "../../../features/admin/hooks/useTeachers";
import { useCourses } from "../../../features/admin/hooks/useCourses";
import { useUpdateOffer } from "../../../features/admin/hooks/useOffers";
import type { Offer, UpdateOfferPayload } from "../../../types/offers";
import type { OfferRow } from "../../../features/admin/pages/Offers/components/Offers";

interface EditModalProps {
    isOpen: boolean;
    onClose: () => void;
    offer: Offer | OfferRow | null;
}

export default function EditModal({ isOpen, onClose, offer }: EditModalProps) {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const { mutate: updateOffer, isPending } = useUpdateOffer();
    const { data: coursesData, isLoading: isLoadingCourses } = useCourses(1, 100);
    const { data: studentsData, isLoading: isLoadingStudents } = useStudents("1", "100");
    const { data: teachersData, isLoading: isLoadingTeachers } = useTeachers("1", "100");

    const courseOptions = coursesData?.data?.courses?.map((course) => {
        const title = course.translations?.find((tr) => tr.locale === (isRtl ? 'ar' : 'en'))?.title
            || course.translations?.[0]?.title
            || `Course #${course.id}`;
        return {
            value: course.id,
            label: title,
        };
    }) || [];

    const studentOptions = studentsData?.data?.students?.map((student) => ({
        value: student.id,
        label: student.user?.fullName
            ? `${student.user.fullName} (${student.user.email || ""})`
            : `Student #${student.id}`,
    })) || [];

    const teacherOptions = teachersData?.data?.teachers?.map((teacher) => ({
        value: teacher.id,
        label: teacher.user?.fullName
            ? `${teacher.user.fullName} (${teacher.user.email || ""})`
            : `Teacher #${teacher.id}`,
    })) || [];

    const {
        register,
        control,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors }
    } = useForm<OfferFormValues>({
        resolver: zodResolver(OfferSchema),
        defaultValues: {
            name: "",
            courseId: "",
            target: "",
            offerType: "PERCENTAGE",
            discount: 0,
            offerDesc: "",
            startDate: "",
            endDate: "",
            status: "ACTIVE",
            studentIds: [],
            teacherIds: []
        }
    });

    const selectedTarget = watch("target");
    const targetValue = (
        typeof selectedTarget === "object" && selectedTarget !== null
            ? (selectedTarget as any).value
            : selectedTarget
    )?.toString().trim();

    useEffect(() => {
        if (!isOpen) return;
        if (targetValue && targetValue !== "SPECIFIC_STUDENTS") {
            setValue("studentIds", []);
        }
        if (targetValue && targetValue !== "SPECIFIC_TEACHERS") {
            setValue("teacherIds", []);
        }
    }, [targetValue, isOpen, setValue]);

    useEffect(() => {
        if (offer && isOpen) {
            const offerName = (offer as Offer)?.translations?.find((tr) => tr.locale === (isRtl ? 'ar' : 'en'))?.name
                || (offer as Offer)?.translations?.[0]?.name
                || (offer as any)?.name
                || "";
            const offerDesc = (offer as Offer)?.translations?.find((tr) => tr.locale === (isRtl ? 'ar' : 'en'))?.offerDesc
                || (offer as Offer)?.translations?.[0]?.offerDesc
                || (offer as any)?.offerDesc
                || "";
            const courseId = (offer as Offer)?.courseId || (offer as any)?.courseId || (offer as Offer)?.course?.id || "";
            const discount = Number((offer as any)?.discount) || 0;
            const rawStatus = ((offer.status as any)?.toUpperCase() || "ACTIVE") as OfferFormValues["status"];
            const rawTarget = offer.target || "";
            const startDate = offer.startDate ? dayjs(offer.startDate).format("YYYY-MM-DD") : "";
            const endDate = offer.endDate ? dayjs(offer.endDate).format("YYYY-MM-DD") : "";
            const studentIds = (offer as Offer)?.studentIds || [];
            const teacherIds = (offer as Offer)?.teacherIds || [];

            reset({
                name: offerName,
                courseId: courseId,
                target: rawTarget,
                offerType: offer.offerType || "PERCENTAGE",
                discount: discount,
                offerDesc: offerDesc,
                startDate: startDate,
                endDate: endDate,
                status: rawStatus,
                studentIds: studentIds,
                teacherIds: teacherIds,
            });
        }
    }, [offer, isOpen, reset, isRtl]);

    const handleClose = () => {
        reset();
        onClose();
    };

    const onSubmit = (data: OfferFormValues) => {
        if (!offer?.id) return;

        const rawTarget = typeof data.target === "object" && data.target !== null ? (data.target as any).value : data.target;
        const normalizedTarget = (rawTarget ?? "").toString().trim();

        const payload: UpdateOfferPayload = {
            courseId: data.courseId ? data.courseId : null,
            target: normalizedTarget,
            offerType: typeof data.offerType === "object" && data.offerType !== null ? (data.offerType as any).value : data.offerType,
            discount: Number(data.discount),
            startDate: dayjs(data.startDate).startOf('day').toISOString(),
            endDate: dayjs(data.endDate).hour(23).minute(59).second(59).millisecond(0).toISOString(),
            status: (data.status?.toUpperCase() as any) || "ACTIVE",
            translations: [
                {
                    locale: isRtl ? "ar" : "en",
                    name: data.name,
                    offerDesc: data.offerDesc,
                }
            ],
            ...(normalizedTarget === "SPECIFIC_STUDENTS" ? { studentIds: data.studentIds || [] } : {}),
            ...(normalizedTarget === "SPECIFIC_TEACHERS" ? { teacherIds: data.teacherIds || [] } : {}),
        };

        updateOffer(
            { offerId: offer.id, payload },
            {
                onSuccess: () => {
                    message.success(t('common.success', 'Operation completed successfully'));
                    handleClose();
                },
                onError: (error: any) => {
                    const validationDetail = error?.response?.data?.validationError?.[0]?.details?.[0]?.message;
                    const errorMsg = validationDetail || error?.response?.data?.message || error?.response?.data?.error_message || error?.message || t('common.error', 'Something went wrong');
                    message.error(errorMsg);
                }
            }
        );
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Edit className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t('offers.editTitle', 'Edit Offer')}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t('offers.editDesc', 'Update offer details below.')}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                        
                        {/* Title & Course Row */}
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <ChartNoAxesGantt className="w-3.5 h-3.5" />
                                    {t('offers.title', 'Title')} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.name ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder={t('offers.titlePlaceholder', 'Enter title')}
                                    {...register("name")}
                                />
                                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <BookOpen className="w-3.5 h-3.5" /> {t('offers.course', 'Course')} <span className="text-red-500">*</span>
                                </label>
                                <Controller
                                    name="courseId"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            showSearch
                                            value={field.value || null}
                                            onChange={(val) => field.onChange(val)}
                                            placeholder={t('offers.selectCourse', 'Select course')}
                                            className={`w-full rounded-2xl border h-11 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.courseId ? 'border-red-500' : 'border-slate-200'}`}
                                            options={courseOptions}
                                            loading={isLoadingCourses}
                                            filterOption={(input, option) =>
                                                (option?.label as string ?? '').toLowerCase().includes(input.toLowerCase())
                                            }
                                        />
                                    )}
                                />
                                {errors.courseId && <span className="text-xs text-red-500 mt-1 block">{errors.courseId.message}</span>}
                            </div>
                        </div>

                        {/* Target Select */}
                        <div className='w-full'>
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                <Users className="w-3.5 h-3.5" /> {t('offers.target', 'Target')} <span className="text-red-500">*</span>
                            </label>
                            <Controller
                                name="target"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        value={typeof field.value === "object" && field.value !== null ? (field.value as any).value : (field.value || null)}
                                        onChange={(val) => field.onChange(val)}
                                        placeholder={t('offers.selectTarget', 'Select target')}
                                        className={`w-full rounded-2xl border h-11 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.target ? 'border-red-500' : 'border-slate-200'}`}
                                        options={[
                                            { value: "ALL_USERS", label: t('offers.targetAllUsers', 'All Users') },
                                            { value: "ALL_STUDENTS", label: t('offers.targetAllStudents', 'All Students') },
                                            { value: "ALL_TEACHERS", label: t('offers.targetAllTeachers', 'All Teachers') },
                                            { value: "SPECIFIC_STUDENTS", label: t('offers.targetSpecificStudents', 'Specific Students') },
                                            { value: "SPECIFIC_TEACHERS", label: t('offers.targetSpecificTeachers', 'Specific Teachers') },
                                            { value: "NEW_USERS", label: t('offers.targetNewUsers', 'New Users') },
                                        ]}
                                    />
                                )}
                            />
                            {errors.target && <span className="text-xs text-red-500 mt-1 block">{errors.target.message}</span>}
                        </div>

                        {/* Conditional Specific Students Select */}
                        {targetValue === "SPECIFIC_STUDENTS" && (
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <GraduationCap className="w-3.5 h-3.5" /> {t('offers.specificStudents', 'Specific Students')} <span className="text-red-500">*</span>
                                </label>
                                <Controller
                                    name="studentIds"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            mode="multiple"
                                            showSearch
                                            allowClear
                                            maxTagCount="responsive"
                                            placeholder={t('offers.selectStudents', 'Select students')}
                                            className="w-full custom-select"
                                            options={studentOptions}
                                            loading={isLoadingStudents}
                                            filterOption={(input, option) =>
                                                (option?.label as string ?? '').toLowerCase().includes(input.toLowerCase())
                                            }
                                        />
                                    )}
                                />
                                {errors.studentIds && <span className="text-xs text-red-500 mt-1 block">{errors.studentIds.message}</span>}
                            </div>
                        )}

                        {/* Conditional Specific Teachers Select */}
                        {targetValue === "SPECIFIC_TEACHERS" && (
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Users className="w-3.5 h-3.5" /> {t('offers.specificTeachers', 'Specific Teachers')} <span className="text-red-500">*</span>
                                </label>
                                <Controller
                                    name="teacherIds"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            mode="multiple"
                                            showSearch
                                            allowClear
                                            maxTagCount="responsive"
                                            placeholder={t('offers.selectTeachers', 'Select teachers')}
                                            className="w-full custom-select"
                                            options={teacherOptions}
                                            loading={isLoadingTeachers}
                                            filterOption={(input, option) =>
                                                (option?.label as string ?? '').toLowerCase().includes(input.toLowerCase())
                                            }
                                        />
                                    )}
                                />
                                {errors.teacherIds && <span className="text-xs text-red-500 mt-1 block">{errors.teacherIds.message}</span>}
                            </div>
                        )}

                        {/* Offer Type & Discount Row */}
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Percent className="w-3.5 h-3.5" /> {t('offers.offerType', 'Offer Type')} <span className="text-red-500">*</span>
                                </label>
                                <Controller
                                    name="offerType"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            value={typeof field.value === "object" && field.value !== null ? (field.value as any).value : (field.value || null)}
                                            onChange={(val) => field.onChange(val)}
                                            placeholder={t('offers.selectType', 'Select type')}
                                            className={`w-full rounded-2xl border h-11 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.offerType ? 'border-red-500' : 'border-slate-200'}`}
                                            options={[
                                                { value: "PERCENTAGE", label: t('offers.percentage', 'Percentage') },
                                                { value: "FIXED", label: t('offers.fixed', 'Fixed') },
                                            ]}
                                        />
                                    )}
                                />
                                {errors.offerType && <span className="text-xs text-red-500 mt-1 block">{errors.offerType.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Percent className="w-3.5 h-3.5" /> {t('offers.discount', 'Discount')} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    step="any"
                                    className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.discount ? 'border-red-500' : 'border-slate-200'}`}
                                    placeholder={t('offers.discountPlaceholder', 'e.g. 25')}
                                    {...register("discount", { valueAsNumber: true })}
                                />
                                {errors.discount && <span className="text-xs text-red-500 mt-1 block">{errors.discount.message}</span>}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="w-full">
                            <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                <ListSortDescending className="w-3.5 h-3.5" /> {t('offers.description', 'Description')} <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                className={`w-full max-h-40 min-h-12 rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.offerDesc ? 'border-red-500' : 'border-slate-200'}`}
                                placeholder={t('offers.descriptionPlaceholder', 'e.g. 10% off on all courses')}
                                {...register("offerDesc")}
                            ></textarea>
                            {errors.offerDesc && <span className="text-xs text-red-500 mt-1 block">{errors.offerDesc.message}</span>}
                        </div>

                        {/* Dates & Status Row */}
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Calendar className="w-3.5 h-3.5" /> {t('offers.startDate', 'Start Date')} <span className="text-red-500">*</span>
                                </label>
                                <Controller
                                    name="startDate"
                                    control={control}
                                    render={({ field }) => (
                                        <DatePicker
                                            {...field}
                                            value={field.value ? dayjs(field.value) : null}
                                            onChange={(_, dateString) => field.onChange(dateString)}
                                            className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.startDate ? 'border-red-500' : 'border-slate-200'}`}
                                            format="YYYY-MM-DD"
                                        />
                                    )}
                                />
                                {errors.startDate && <span className="text-xs text-red-500 mt-1 block">{errors.startDate.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Calendar className="w-3.5 h-3.5" /> {t('offers.endDate', 'End Date')} <span className="text-red-500">*</span>
                                </label>
                                <Controller
                                    name="endDate"
                                    control={control}
                                    render={({ field }) => (
                                        <DatePicker
                                            {...field}
                                            value={field.value ? dayjs(field.value) : null}
                                            onChange={(_, dateString) => field.onChange(dateString)}
                                            className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all bg-white cursor-pointer ${errors.endDate ? 'border-red-500' : 'border-slate-200'}`}
                                            format="YYYY-MM-DD"
                                        />
                                    )}
                                />
                                {errors.endDate && <span className="text-xs text-red-500 mt-1 block">{errors.endDate.message}</span>}
                            </div>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                    <Activity className="w-3.5 h-3.5" /> {t('common.status', 'Status')} <span className="text-red-500">*</span>
                                </label>
                                <select
                                    className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200 cursor-pointer"
                                    {...register("status")}
                                >
                                    <option value="ACTIVE">{t('offers.statusActive', 'Active')}</option>
                                    <option value="INACTIVE">{t('offers.statusInactive', 'Inactive')}</option>
                                    <option value="SCHEDULED">{t('offers.statusScheduled', 'Scheduled')}</option>
                                    <option value="EXPIRED">{t('offers.statusExpired', 'Expired')}</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            {t('common.cancel', 'Cancel')}
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isPending ? t('common.updating', 'Updating...') : t('offers.updateOffer', 'Update Offer')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}