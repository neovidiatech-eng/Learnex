import { BookOpen, Clock, Edit2, Users } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";

export default function CourseHeader() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
                    <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">
                        <div className="w-full h-60 bg-[#1a1a2e] rounded-xl mb-6  relative">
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
                                <button 
                                    onClick={() => navigate(`/courses/edit/${id}`)}
                                    className="p-1.5 text-[#8b9ab0] hover:text-[#163f5f] transition-colors rounded-md hover:bg-[#f4f7fa] cursor-pointer"
                                >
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
  )
}
