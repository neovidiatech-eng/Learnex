import { BookOpen, Edit2, Eye, Trash, User, Users } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DeleteModal from "../../../components/models/DeleteModal";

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
    const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false);

  const handleDeleteCourse = () => {
    setIsDeleteModelOpen(true);
  }

  const navigate = useNavigate()
  
  return (
    <div className="flex flex-col bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)]  transition-all hover:shadow-[0_8px_30px_rgba(22,63,95,0.08)] group">
      
      {/* Image Container */}
      <div className="relative h-40 w-full ">
        <img 
          src={course.image} 
          alt={course.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        
        {/* Category Badge */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-md text-white text-[11px] font-semibold tracking-wide">
          {course.category}
        </div>

        {/* Status Badge */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${
          course.status === 'Published' 
            ? 'bg-[#e2f5ed] text-[#1aa06d]' 
            : 'bg-[#f4f7fa] text-[#8b9ab0]'
        }`}>
          {course.status}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-sm text-[#163f5f] leading-tight mb-1 line-clamp-2">
          {course.name}
        </h3>
        
        <div className="flex items-center gap-2 text-[#8b9ab0] ">
          <User className="w-3.5 h-3.5" />
          <span className="text-[12px] font-medium">{course.instructor}</span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-4 text-[#8b9ab0]">
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium">{course.students.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-[10px] font-medium">{course.lessons} lessons</span>
            </div>
          </div>
          <span className="text-[13px] font-bold text-[#1a73e8]">${course.price}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-3.5 border-t border-[#163f5f]/5 flex items-center justify-between bg-[#f4f7fa]/30">
         <button
         onClick={() => navigate(`/courses/${course.id}`)}
         className="flex items-center m-auto gap-2 bg-gray-100 px-18 py-1 rounded-full text-[#4a6680] bg-gray hover:text-[#163f5f] text-[13px] font-semibold transition-colors hover:cursor-pointer">
          <Eye className="w-4 h-4" />
          Details
        </button>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate(`/courses/edit/${course.id}`)}
            className="p-1.5 text-[#8b9ab0] hover:text-[#163f5f] hover:bg-[#f4f7fa] rounded-md transition-colors" 
            aria-label="Edit course"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-[#8b9ab0] hover:text-[#FF0000] hover:bg-[#FF0000]/10 rounded-md transition-colors" aria-label="Delete course" onClick={handleDeleteCourse}>
            
            <Trash className="w-4 h-4" />
          </button>
        </div>
      </div>
      <DeleteModal isOpen={isDeleteModelOpen} onClose={() => setIsDeleteModelOpen(false)} name={course.name} />
    </div>
  )
}
