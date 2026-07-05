import { ArrowLeftIcon, Edit2, Users, BookOpen, Clock, Layers, DollarSign, Percent, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CourseDetails() {
    const navigate = useNavigate();
    
    return (
        <div className="flex flex-col gap-2 max-w-[1400px] w-full animate-in fade-in duration-500">
            <div>
                <button 
                    className="flex items-center gap-2 text-[#4a6680] hover:text-[#163f5f] text-[13px] font-medium transition-colors" 
                    onClick={() => navigate('/courses')}
                >
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back to Courses
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-2">
                {/* Left Column */}
                <div className="flex-1 flex flex-col gap-6">
                    {/* Course Header Card */}
                    <div className="bg-white rounded-[16px] border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] overflow-hidden">
                        <div className="w-full h-[320px] bg-[#1a1a2e] rounded-[12px] mb-6 overflow-hidden relative">
                           {/* Placeholder matching the code aesthetic */}
                           <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Course Cover" className="w-full h-full object-cover opacity-80" />
                        </div>

                        <div className="flex items-center justify-between mb-4 mx-5">
                            <span className="px-3 py-1 bg-[#f4f7fa] text-[#4a6680] text-[12px] font-semibold rounded-full border border-[#163f5f]/5">
                                Technology
                            </span>
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 bg-[#e2f5ed] text-[#1aa06d] text-[12px] font-semibold rounded-full border border-[#1aa06d]/20">
                                    Published
                                </span>
                                <button className="p-1.5 text-[#8b9ab0] hover:text-[#163f5f] transition-colors rounded-md hover:bg-[#f4f7fa]">
                                    <Edit2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <h1 className="text-[24px] font-bold text-[#163f5f] mb-3 mx-5">Complete Web Development 2024</h1>
                        <p className="text-[#4a6680] text-[14px] leading-relaxed mb-6 px-5">
                            A comprehensive course covering modern web development from the ground up. You'll learn HTML, CSS, JavaScript, React, Node.js, and deploy real production applications.
                        </p>

                        <div className="flex items-center gap-6 flex-wrap border-t border-[#163f5f]/5 py-5 mx-5">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-bold">
                                    EC
                                </div>
                                <span className="text-[14px] font-semibold text-[#1a1a2e]">Dr. Emily Carter</span>
                            </div>
                            <div className="flex items-center gap-2 text-[#8b9ab0]">
                                <Users className="w-4 h-4" />
                                <span className="text-[13px] font-medium">1,234 students</span>
                            </div>
                            <div className="flex items-center gap-2 text-[#8b9ab0]">
                                <BookOpen className="w-4 h-4" />
                                <span className="text-[13px] font-medium">42 lessons</span>
                            </div>
                            <div className="flex items-center gap-2 text-[#8b9ab0]">
                                <Clock className="w-4 h-4" />
                                <span className="text-[13px] font-medium">48 hours</span>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    {/* <div className="flex items-center gap-8 border-b border-[#163f5f]/10 mb-2 px-2">
                        <button className="pb-3 text-[14px] font-bold text-[#163f5f] border-b-2 border-[#163f5f]">Overview</button>
                        <button className="pb-3 text-[14px] font-medium text-[#8b9ab0] hover:text-[#163f5f] transition-colors">Curriculum</button>
                        <button className="pb-3 text-[14px] font-medium text-[#8b9ab0] hover:text-[#163f5f] transition-colors">Students</button>
                        <button className="pb-3 text-[14px] font-medium text-[#8b9ab0] hover:text-[#163f5f] transition-colors">Reviews</button>
                    </div>

                    <div className="bg-white rounded-[16px] border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
                        <h3 className="text-[18px] font-bold text-[#163f5f] mb-5">What You'll Learn</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {['Build responsive websites with HTML5 & CSS3', 'Master modern JavaScript (ES6+)', 'Build complex SPAs with React', 'Develop backend APIs with Node.js & Express', 'Work with MongoDB and databases', 'Deploy applications to production'].map((item, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#e2f5ed] text-[#1aa06d] flex items-center justify-center shrink-0">
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-[14px] text-[#4a6680] leading-snug">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div> */}
                </div> 

                {/* Right Column */}
                <div className="w-full lg:w-[320px] flex flex-col gap-6">
                    {/* Action Card */}
                    <div className="bg-white rounded-[16px] border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
                        <h2 className="text-[25px] font-bold text-[#1a1a2e] tracking-tight mb-6">$89</h2>
                        <button className="w-full bg-[#163f5f] hover:bg-[#1a4a70] text-white text-[14px] font-semibold py-2.5 rounded-lg transition-colors mb-3 shadow-md shadow-[#163f5f]/20">
                            Enroll Student
                        </button>
                        <button className="w-full bg-white hover:bg-[#f4f7fa] text-[#163f5f] border border-[#163f5f]/20 text-[14px] font-semibold py-2.5 rounded-lg transition-colors">
                            Preview Course
                        </button>
                    </div>

                    {/* Stats Card */}
                    <div className="bg-white rounded-[16px] border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
                        <h3 className="text-[16px] font-bold text-[#163f5f] mb-5">Course Stats</h3>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                                    <Users className="w-4 h-4" />
                                    <span className="text-[13px] font-medium">Total Students</span>
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a2e]">1,234</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                                    <Layers className="w-4 h-4" />
                                    <span className="text-[13px] font-medium">Total Lessons</span>
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a2e]">42</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                                    <DollarSign className="w-4 h-4" />
                                    <span className="text-[13px] font-medium">Total Revenue</span>
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a2e]">$87,861</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                                    <Percent className="w-4 h-4" />
                                    <span className="text-[13px] font-medium">Completion Rate</span>
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a2e]">73%</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-[#8b9ab0]">
                                    <Star className="w-4 h-4" />
                                    <span className="text-[13px] font-medium">Avg. Rating</span>
                                </div>
                                <span className="text-[14px] font-bold text-[#1a1a2e]">4.8 / 5.0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
