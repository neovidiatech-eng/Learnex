import { useState } from "react";
import { BookOpen, Clock, Edit2, Users, Award, ChevronLeft, ChevronRight, Play, Image as ImageIcon } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetCourseById } from "../../../hooks/useCourses";


export default function CourseHeader() {
    const { id } = useParams();
    const { data, isLoading } = useGetCourseById(id);
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);

    const course = data?.data?.course;
    const title = course?.translations?.[0]?.title || "Course Details";
    const description = course?.translations?.[0]?.description || "No description available.";
    const categoryName = course?.category?.translations?.[0]?.name || course?.category?.slug || "General";
    const isPublished = course?.status === "PUBLISHED" || course?.status === "Published";
    const instructorName = course?.instructor?.fullName || "Instructor";
    const studentsCount = course?.totalStudentsCount ?? course?._count?.enrollments ?? 0;
    const lessonsCount = course?.totalLessonsCount ?? course?._count?.sections ?? 0;
    const durationHours = course?.durationHours ?? 0;

    const rawThumbnail = course?.thumbnail;
    const cleanPath = rawThumbnail?.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").replace(/^\/+/, "");
    const thumbnail = cleanPath
        ? (cleanPath.startsWith("http")
            ? cleanPath
            : `/${cleanPath.startsWith("uploads/") ? cleanPath : `uploads/courses/${cleanPath}`}`)
        : "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";

    const rawVideo = course?.previewVideoUrl;
    const cleanVideoPath = rawVideo?.replace(/^https?:\/\/learnx\.agro-plus\.net/, "").replace(/^\/+/, "");
    const videoUrl = cleanVideoPath
        ? (cleanVideoPath.startsWith("http")
            ? cleanVideoPath
            : `/${cleanVideoPath.startsWith("uploads/") ? cleanVideoPath : `uploads/courses/${cleanVideoPath}`}`)
        : null;

    const slides: Array<{ type: "image" | "video"; url: string; label: string }> = [
        { type: "image", url: thumbnail, label: "Course Image" },
        ...(videoUrl ? [{ type: "video" as const, url: videoUrl, label: "Preview Video" }] : [])
    ];

    if (isLoading) {
        return <div className="p-6 bg-white rounded-2xl animate-pulse h-96" />;
    }

    return (
        <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] ">
            <div className="w-full h-72 md:h-80 bg-[#0f172a] rounded-xl mb-6 relative overflow-hidden group select-none">
                {slides[currentSlide]?.type === "image" ? (
                    <div className="w-full h-full relative">
                        <img
                            src={slides[currentSlide].url}
                            alt={title}
                            onError={(e) => {
                                e.currentTarget.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
                            }}
                            className="w-full h-full object-cover"
                        />
                    </div>
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-black">
                        <video
                            src={slides[currentSlide].url}
                            controls
                            className="w-full h-full object-contain"
                        />
                    </div>
                )}

                {/* Carousel Navigation Arrows */}
                {slides.length > 1 && (
                    <>
                        <button
                            onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 cursor-pointer shadow-md z-10"
                            aria-label="Previous slide"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 cursor-pointer shadow-md z-10"
                            aria-label="Next slide"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>

                        {/* Carousel Indicators */}
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full z-10">
                            {slides.map((s, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentSlide(idx)}
                                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                        currentSlide === idx
                                            ? "bg-white text-[#163f5f] font-semibold shadow-sm"
                                            : "text-white/80 hover:text-white hover:bg-white/20"
                                    }`}
                                >
                                    {s.type === "image" ? (
                                        <>
                                            <ImageIcon className="w-3.5 h-3.5" />
                                            <span>Image</span>
                                        </>
                                    ) : (
                                        <>
                                            <Play className="w-3.5 h-3.5 fill-current" />
                                            <span>Video</span>
                                        </>
                                    )}
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <div className="flex items-center justify-between mb-4 mx-5 flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#f4f7fa] text-[#4a6680] text-[12px] font-semibold rounded-full border border-[#163f5f]/5">
                    {categoryName}
                </span>
                <div className="flex items-center gap-3">
                    {course?.hasCertificate && (
                        <span className="px-3 py-1 text-[12px] font-semibold rounded-full border bg-amber-50 text-amber-700 border-amber-200/60 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-amber-600" />
                            Certificate Included
                        </span>
                    )}
                    <span className={`px-3 py-1 text-[12px] font-semibold rounded-full border ${isPublished
                            ? "bg-[#e2f5ed] text-[#1aa06d] border-[#1aa06d]/20"
                            : "bg-[#f4f7fa] text-[#8b9ab0] border-[#163f5f]/5"
                        }`}>
                        {isPublished ? "Published" : "Draft"}
                    </span>
                    <button
                        onClick={() => navigate(`/courses/edit/${id}`)}
                        className="p-1.5 text-[#8b9ab0] hover:text-[#163f5f] transition-colors rounded-md hover:bg-[#f4f7fa] cursor-pointer"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <h1 className="text-[24px] font-bold text-[#163f5f] mb-3 mx-5">{title}</h1>
            <p className="text-[#4a6680] text-[14px] leading-relaxed mb-6 px-5">
                {description}
            </p>

            <div className="flex items-center gap-6 flex-wrap border-t border-[#163f5f]/5 py-5 mx-5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-bold">
                        {instructorName.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-[14px] font-semibold text-[#1a1a2e]">{instructorName}</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <Users className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{studentsCount.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{lessonsCount} lessons</span>
                </div>
                <div className="flex items-center gap-2 text-[#8b9ab0]">
                    <Clock className="w-4 h-4" />
                    <span className="text-[13px] font-medium">{durationHours} hours</span>
                </div>
            </div>
        </div>
    );
}
