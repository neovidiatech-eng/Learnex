import { BookOpen, Edit2, Eye, MoreHorizontal, User } from "lucide-react";

export type Course = {
    id: string;
    name: string;
    image: string;
    instructor: string;
    price: number;
    category: string;
    students: number;
    lessons: number;
    status: 'Published' | 'Draft';
}

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="flex flex-col bg-white rounded-[12px] border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] overflow-hidden transition-all hover:shadow-[0_8px_30px_rgba(22,63,95,0.08)] group">
      
      {/* Image Container */}
      <div className="relative h-[160px] w-full overflow-hidden">
        <img 
          src={course.image} 
          alt={course.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        
        {/* Category Badge */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-[6px] text-white text-[11px] font-semibold tracking-wide">
          {course.category}
        </div>

        {/* Status Badge */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-[6px] text-[11px] font-bold tracking-wide ${
          course.status === 'Published' 
            ? 'bg-[#e2f5ed] text-[#1aa06d]' 
            : 'bg-[#f4f7fa] text-[#8b9ab0]'
        }`}>
          {course.status}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-[15px] text-[#163f5f] leading-tight mb-2 line-clamp-2">
          {course.name}
        </h3>
        
        <div className="flex items-center gap-2 text-[#8b9ab0] mb-4">
          <User className="w-3.5 h-3.5" />
          <span className="text-[13px] font-medium">{course.instructor}</span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-4 text-[#8b9ab0]">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span className="text-[13px] font-medium">{course.students.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[13px] font-medium">{course.lessons} lessons</span>
            </div>
          </div>
          <span className="text-[16px] font-extrabold text-[#1a73e8]">${course.price}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-3.5 border-t border-[#163f5f]/5 flex items-center justify-between bg-[#f4f7fa]/30">
        <button className="flex items-center gap-2 text-[#4a6680] bg-gray hover:text-[#163f5f] text-[13px] font-semibold transition-colors">
          <Eye className="w-4 h-4" />
          Details
        </button>
        
        <div className="flex items-center gap-2">
          <button className="p-1.5 text-[#8b9ab0] hover:text-[#163f5f] hover:bg-[#f4f7fa] rounded-md transition-colors" aria-label="Edit course">
            <Edit2 className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-[#8b9ab0] hover:text-[#163f5f] hover:bg-[#f4f7fa] rounded-md transition-colors" aria-label="More options">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  )
}
