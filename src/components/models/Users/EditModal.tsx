import type { Staff } from "../../../types/staff";
import { zodResolver } from "@hookform/resolvers/zod"
import type { UsersFormValues } from "../../../lib/schema/UsersSchema"
import { UsersSchema } from "../../../lib/schema/UsersSchema";
import { useForm } from "react-hook-form";
import { useUpdateStaff, useStaffRoles } from "../../../features/admin/hooks/useStaff";
import { X, Mail, ShieldUser, Activity, User, Phone, Lock, Eye, EyeOff, Globe } from "lucide-react";
import { useState } from 'react';
import countryList from "react-select-country-list";
import { useTranslation } from "react-i18next";

interface ViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    staff: Staff | null;
}

export default function EditModal({ isOpen, onClose, staff }: ViewModalProps) {
    const { t } = useTranslation();
    const [showPassword, setShowPassword] = useState(false);
    const countries = countryList().getData();
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<UsersFormValues>({
        resolver: zodResolver(UsersSchema),
        values: {
            fullName: staff?.fullName || "",
            email: staff?.email || "",
            password: "", // leave empty for edit unless user wants to change
            phone: staff?.phone || "",
            country: staff?.country || "",
            roleId: staff?.role?.id || "",
            status: (staff?.status || "ACTIVE") as any,
        }
    })

    const { mutate: updateStaff, isPending } = useUpdateStaff();
    const { data: rolesResponse } = useStaffRoles();
    const roles = rolesResponse?.data?.roles || [];

    const onSubmit = (data: UsersFormValues) => {
        if (!staff) return;
        updateStaff({
            staffId: staff.id,
            data: {
                fullName: data.fullName,
                email: data.email,
                password: data.password || undefined,
                phone: data.phone,
                country: data.country,
                status: data.status as any,
                roleId: data.roleId
            }
        }, {
            onSuccess: () => {
                onClose();
            }
        });
    }


    if (!isOpen || !staff) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center ">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between p-5 border-b border-slate-100 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-[16px] font-bold text-slate-900">{t("modals.users.editTitle", "Edit Staff Member")}</h2>
                            <p className="text-[13px] font-medium text-slate-500">{t("modals.users.enterDetails", "Enter staff member details below.")}</p>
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

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0 overflow-hidden">
                    {/* Scrollable Fields Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><User className="w-3.5 h-3.5" /> {t("modals.users.fullName", "Full Name")} <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.fullName ? 'border-red-500' : 'border-slate-200'}`} placeholder={t("modals.users.fullNamePlaceholder", "Enter name")}
                                    {...register("fullName")}
                                />
                                {errors.fullName && <span className="text-xs text-red-500 mt-1 block">{errors.fullName.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Mail className="w-3.5 h-3.5" /> {t("modals.users.email", "Email Address")} <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.email ? 'border-red-500' : 'border-slate-200'}`} placeholder="member@example.com"
                                    {...register("email")}
                                />
                                {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
                            </div>
                        </div>

                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full relative">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Lock className="w-3.5 h-3.5" /> {t("modals.users.password", "Password")}</label>
                                <div className="relative">
                                    <input type={showPassword ? "text" : "password"} className={`w-full rounded-xl border p-2.5 pe-10 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.password ? 'border-red-500' : 'border-slate-200'}`} placeholder="••••••••"
                                        {...register("password")}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {errors.password && <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Phone className="w-3.5 h-3.5" /> {t("modals.users.phone", "Phone")} <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.phone ? 'border-red-500' : 'border-slate-200'}`} placeholder="+201099887766"
                                    {...register("phone")}
                                />
                                {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>}
                            </div>
                        </div>

                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Globe className="w-3.5 h-3.5" /> {t("modals.users.country", "Country")} <span className="text-red-500">*</span></label>
                                <select className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.country ? 'border-red-500' : 'border-slate-200'}`}
                                    {...register("country")}>
                                    <option value="">{t("modals.users.selectCountry", "Select country")}</option>
                                    {countries.map((country: any) => (
                                        <option key={country.value} value={country.label}>{country.label}</option>
                                    ))}
                                </select>
                                {errors.country && <span className="text-xs text-red-500 mt-1 block">{errors.country.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><ShieldUser className="w-4 h-4" /> {t("modals.users.role", "Role")} <span className="text-red-500">*</span></label>
                                <select className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.roleId ? 'border-red-500' : 'border-slate-200'}`}
                                    {...register("roleId")}>
                                    <option value="">{t("modals.users.selectRole", "Select Role")}</option>
                                    {roles.map(r => (
                                        <option key={r.id} value={r.id}>{r.roleTranslations?.[0]?.name || r.slug}</option>
                                    ))}
                                </select>
                                {errors.roleId && <span className="text-xs text-red-500 mt-1 block">{errors.roleId.message}</span>}
                            </div>
                        </div>
                        
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> {t("modals.users.status", "Status")} <span className="text-red-500">*</span></label>
                                <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200"
                                    {...register("status")}>
                                    <option value="ACTIVE">{t("status.active", "Active")}</option>
                                    <option value="PENDING_VERIFICATION">{t("status.pendingVerification", "Pending Verification")}</option>
                                    <option value="PENDING_REVIEW">{t("status.pendingReview", "Pending Review")}</option>
                                    <option value="SUSPENDED">{t("status.suspended", "Suspended")}</option>
                                    <option value="BLOCKED">{t("status.blocked", "Blocked")}</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-white mt-auto shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2.5 text-[13px] hover:text-red-600 font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 cursor-pointer"
                        >
                            {t("common.cancel", "Cancel")}
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-50"
                        >
                            {isPending ? t("common.saving", "Saving...") : t("modals.users.saveStaff", "Save Staff Member")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}