import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { UsersFormValues } from '../../../lib/schema/UsersSchema';
import { UsersSchema } from "../../../lib/schema/UsersSchema";
import { Activity, Mail, ShieldUser, User, X, Phone, Lock, Eye, EyeOff, Globe } from "lucide-react";
import { useCreateStaff, useStaffRoles } from "../../../features/admin/hooks/useStaff";
import { useState } from 'react';
import countryList from "react-select-country-list";


interface AddModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddModal({ isOpen, onClose }: AddModalProps) {
    const [showPassword, setShowPassword] = useState(false);
    const countries = countryList().getData();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<UsersFormValues>({
        resolver: zodResolver(UsersSchema),
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
            phone: "",
            country: "",
            roleId: "",
            status: "ACTIVE",
        }
    })

    const { mutate: createStaff, isPending } = useCreateStaff();
    const { data: rolesResponse } = useStaffRoles();
    const roles = rolesResponse?.data?.roles || [];

    const onSubmit = (data: UsersFormValues) => {
        createStaff({
            fullName: data.fullName,
            email: data.email,
            password: data.password || undefined,
            phone: data.phone, 
            country: data.country, 
            status: data.status,
            roleId: data.roleId
        }, {
            onSuccess: () => {
                onClose();
            }
        });
    }


    if (!isOpen) return null;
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
                            <h2 className="text-[16px] font-bold text-slate-900">Add New Staff Member</h2>
                            <p className="text-[13px] font-medium text-slate-500">Enter staff member details below.</p>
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
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><User className="w-3.5 h-3.5" /> Full Name <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.fullName ? 'border-red-500' : 'border-slate-200'}`} placeholder="Enter name"
                                    {...register("fullName")}
                                />
                                {errors.fullName && <span className="text-xs text-red-500 mt-1 block">{errors.fullName.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Mail className="w-3.5 h-3.5" /> Email Address <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.email ? 'border-red-500' : 'border-slate-200'}`} placeholder="member@example.com"
                                    {...register("email")}
                                />
                                {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
                            </div>
                        </div>

                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full relative">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Lock className="w-3.5 h-3.5" /> Password <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <input type={showPassword ? "text" : "password"} className={`w-full rounded-xl border p-2.5 pr-10 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.password ? 'border-red-500' : 'border-slate-200'}`} placeholder="Password"
                                        {...register("password")}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {errors.password && <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Phone className="w-3.5 h-3.5" /> Phone <span className="text-red-500">*</span></label>
                                <input type="text" className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.phone ? 'border-red-500' : 'border-slate-200'}`} placeholder="+201099887766"
                                    {...register("phone")}
                                />
                                {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>}
                            </div>
                        </div>

                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Globe className="w-3.5 h-3.5" /> Country <span className="text-red-500">*</span></label>
                                <select className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.country ? 'border-red-500' : 'border-slate-200'}`}
                                    {...register("country")}>
                                    <option value="">Select country</option>
                                    {countries.map((country: any) => (
                                        <option key={country.value} value={country.label}>{country.label}</option>
                                    ))}
                                </select>
                                {errors.country && <span className="text-xs text-red-500 mt-1 block">{errors.country.message}</span>}
                            </div>
                            <div className="w-full">
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><ShieldUser className="w-4 h-4" /> Role <span className="text-red-500">*</span></label>
                                <select className={`w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white ${errors.roleId ? 'border-red-500' : 'border-slate-200'}`}
                                    {...register("roleId")}>
                                    <option value="">Select Role</option>
                                    {roles.map(r => (
                                        <option key={r.id} value={r.id}>{r.roleTranslations?.[0]?.name || r.slug}</option>
                                    ))}
                                </select>
                                {errors.roleId && <span className="text-xs text-red-500 mt-1 block">{errors.roleId.message}</span>}
                            </div>
                        </div>
                        
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col w-full'>
                                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5"><Activity className="w-3.5 h-3.5" /> Status <span className="text-red-500">*</span></label>
                                <select className="w-full rounded-xl border p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white border-slate-200"
                                    {...register("status")}>
                                    <option value="ACTIVE">Active</option>
                                    <option value="PENDING_VERIFICATION">Pending Verification</option>
                                    <option value="PENDING_REVIEW">Pending Review</option>
                                    <option value="SUSPENDED">Suspended</option>
                                    <option value="BLOCKED">Blocked</option>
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
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isPending}
                    className="px-6 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer disabled:opacity-50"
                >
                    {isPending ? 'Saving...' : 'Save Staff Member'}
                </button>
            </div>
        </form>
            </div >
        </div >
    )
}