import { X, User } from 'lucide-react';

interface TeacherModelProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function TeacherModel({ isOpen, onClose }: TeacherModelProps) {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/*Backdrop*/}
            <div
                className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            >
            </div>
            {/*Model Content*/}
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl mx-4 p-6 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
                <div className='flex flex-row items-center justify-between'>
                    <h1 className='text-xl font-semibold text-[#163F5F]'>Add Teacher</h1>
                    <button >
                        <X onClick={onClose} className='hover:cursor-pointer hover:scale-110 transition-colors' />
                    </button>
                </div>
                <form className='flex flex-col min-h-0'>
                    {/* Scrollable Fields Area */}
                    <div className="flex flex-col gap-5 overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <div className='flex justify-center items-center'>
                            <div className=' w-30 h-30 rounded-full border border-gray-200 bg-[#EEF4F9] flex items-center justify-center'>
                                <User className='w-15 h-15 text-[#163F5F]' />
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                <input type="text" className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm" placeholder="Enter first name" />
                            </div>
                            <div className='w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                <input type="text" className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm" placeholder="Enter last name" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input type="email" className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm" placeholder="teacher@example.com" />
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input type="text" className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm" placeholder="+1 (555) 000-0000" />
                            </div>
                            <div className="w-full">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subject/Expertise</label>
                                <select className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm" defaultValue="Maths" >
                                    <option value="">Maths</option>
                                    <option value="">Science</option>
                                    <option value="">History</option>
                                    <option value="">Computer Science</option>
                                    <option value="">English</option>
                                    <option value="">Chemistry</option>
                                    <option value="">Physics</option>
                                </select>
                            </div>
                        </div>
                        <div className='flex flex-col sm:flex-row gap-5'>
                            <div className='flex flex-col gap-1 w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Experience (Years)</label>
                                <input type="number" className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm" placeholder="5" />
                            </div>
                            <div className='flex flex-col gap-1 w-full'>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm" defaultValue="Active">
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </div>


                        </div>
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>Bio</label>
                            <textarea className='w-full h-24 px-3 py-2 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm resize-none' placeholder='Brief biography and teaching philosphy'></textarea>
                        </div>
                        <div className='flex flex-col gap-1 w-full'>
                            <label className='block text-sm font-medium text-gray-700 mb-1'>LinkedIn URL</label>
                            <input type='url' className='w-full h-10 px-3 py-2 rounded-lg border border-gray-200 focus:border-[#163f5f] focus:ring-1 focus:ring-[#163f5f] outline-none transition-all text-sm' placeholder='https://www.linkedin.com/in/teacher'></input>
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
                            className="px-4 py-2 text-sm font-medium text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-lg transition-colors cursor-pointer shadow-sm"
                        >
                            Save Teacher
                        </button>
                    </div>                </form>

            </div>
        </div>

    )


}
