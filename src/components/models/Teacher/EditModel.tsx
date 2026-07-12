import { X } from 'lucide-react';
import type { Teacher } from '../../../features/admin/pages/Teachers'
import { useEffect, useState } from 'react';


interface EditModelProps {
    isOpen: boolean;
    onClose: () => void;
    teacher: Teacher | null
}



export default function EditModel({ isOpen, onClose, teacher }: EditModelProps) {
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [formData, setFormData] = useState({
        Fname: teacher?.name?.split(' ')[0] || '',
        Lname: teacher?.name?.split(' ').slice(1).join(' ') || '',
        email: teacher?.email || '',
        phone: teacher?.phone || '',
        country: teacher?.country || '',
        subject: teacher?.country || '',
        status: teacher?.status || '',
        joined: teacher?.joined || '',
        courses: teacher?.courses || '',
        progress: teacher?.progress || '',
        bio:teacher?.bio||'',
        id: teacher?.id || '',
    })

    useEffect(() => {
        if (teacher && isOpen) {
            setFormData({
                Fname: teacher.name?.split(' ')[0] || '',
                Lname: teacher.name?.split(' ').slice(1).join(' ') || '',
                email: teacher.email || '',
                phone: teacher.phone || '',
                country: teacher.country || '',
                status: teacher.status || '',
                joined: teacher.joined || '',
                subject: teacher.subject || '',
                courses: teacher.courses || '',
                progress: teacher.progress || '',
                bio:teacher.bio||'',
                id: teacher.id || '',
            })
        }
    }, [teacher, isOpen])

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }))
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.Fname.trim()) newErrors.Fname = "First name is required";
        if (!formData.Lname.trim()) newErrors.Lname = "Last name is required";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email format";

        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        if (!formData.country.trim()) newErrors.country = "Country is required";
        if (!formData.joined.trim()) newErrors.joined = "Join date is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleValidate = () => {
        if (validate()) {
            console.log("Data is valid!", formData);
        }
    }

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };


    if (!isOpen || !teacher)
        return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center ">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            >
            </div>

            {/* Model Content */}
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 p-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between mb-6 shrink-0">
                    <h2 className="text-xl font-bold text-[#163f5f]">Add New Teacher</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-lg hover:bg-red-50 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>



                <form className="flex flex-col min-h-0">
                    {/* Scrollable Fields Area */}
                    <div className="flex flex-col gap-5 overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex justify-start items-start pb-5 bg-[#163F5F]/0 p-3 rounded-xl w-full'>
                            <div className="w-16 h-16 rounded-full bg-[#163F5F] flex items-center justify-center text-white text-xl font-bold shrink-0">
                                {getInitials(teacher.name)}
                            </div>
                            <div className="flex flex-col items-center sm:items-start flex-1 text-center sm:text-left pl-3">
                                <h3 className="text-lg font-bold text-[#1a1a2e]">{teacher.name}</h3>
                                <p className="text-sm text-gray-500 mb-3">{teacher.email}</p>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                        ${teacher.status === 'Active' ? 'bg-[#e2f5ed] text-[#1aa06d]' :
                                            teacher.status === 'Inactive' ? 'bg-[#f4f7fa] text-[#8b9ab0]' :
                                                'bg-[#fff8e6] text-[#f2a71b]'}`}
                                    >
                                        {teacher.status}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">Joined {teacher.joined}</span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.Fname ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter first name"
                                    value={formData.Fname}
                                    onChange={handleChange}
                                    name='Fname'
                                />
                                {errors.Fname && <span className="text-xs text-red-500 mt-1 block">{errors.Fname}</span>}
                            </div>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.Lname ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter last name"
                                    value={formData.Lname}
                                    onChange={handleChange}
                                    name='Lname'
                                />
                                {errors.Lname && <span className="text-xs text-red-500 mt-1 block">{errors.Lname}</span>}
                            </div>


                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="teacher@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                name='email'
                            />
                            {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email}</span>}
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.phone ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="+1 (555) 000-0000"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    name='phone'
                                />
                                {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone}</span>}
                            </div>
                            <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.country ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    name='country'
                                />
                                {errors.country && <span className="text-xs text-red-500 mt-1 block">{errors.country}</span>}
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col gap-1 w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date Of Birth</label>
                                <input type="text" className={`w-full h-10 px-3 rounded-lg border ${errors.joined ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="dd/mm/yyyy"
                                    value={formData.joined}
                                    onChange={handleChange}
                                    name='joined'
                                />
                                {errors.joined && <span className="text-xs text-red-500 mt-1 block">{errors.joined}</span>}
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm text-black" defaultValue="Active"
                                    value={formData.status}
                                    onChange={handleChange}
                                    name='status'>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </div>


                        </div>
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>Subject</label>
                            <input type="text" className='w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm resize-none text-black' placeholder='Any notes about this teacher'
                                value={formData.subject}
                                onChange={handleChange}
                                name='notes'/>
                        </div>
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>Assign Courses</label>
                            <input type="text" className='w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm resize-none text-black' placeholder='Enter assigned courses'
                                value={formData.courses}
                                onChange={handleChange}
                                name='courses'/>
                        </div>
                        
                        <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                                <textarea className={`w-full max-h-32 min-h-20 px-3 py-2 rounded-lg border ${errors.bio ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-[#163f5f]'} outline-none transition-all text-sm text-black focus:ring-1`} placeholder="Enter bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    name='bio'
                                />
                                {errors.bio && <span className="text-xs text-red-500 mt-1 block">{errors.bio}</span>}
                            </div>
                    </div>

                    {/* Fixed Footer Buttons */}
                    <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-gray-100 shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleValidate}
                            className="px-4 py-2 text-sm font-medium text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-lg transition-colors cursor-pointer shadow-sm"
                        >
                            Save Student
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}