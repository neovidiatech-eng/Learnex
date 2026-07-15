import { Search } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import AddButton from '../../../components/ui/AddButton'
import type { Course } from '../components/CourseCard'
import { useNavigate } from 'react-router-dom'

const mockCourses: Course[] = [
  {
    id: '1',
    name: 'Complete Web Development 2024',
    instructor: 'Dr. Emily Carter',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    price: 89,
    category: 'Technology',
    students: 1234,
    lessons: 42,
    status: 'Published'
  },
  {
    id: '2',
    name: 'Python for Data Science',
    instructor: 'Prof. Marcus Lee',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600',
    price: 79,
    category: 'Technology',
    students: 876,
    lessons: 38,
    status: 'Published'
  },
  {
    id: '3',
    name: 'Business Strategy Fundamentals',
    instructor: 'Dr. Sophia Patel',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    price: 69,
    category: 'Business',
    students: 654,
    lessons: 28,
    status: 'Published'
  },
  {
    id: '4',
    name: 'UI/UX Design Masterclass',
    instructor: 'Prof. James Turner',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600',
    price: 95,
    category: 'Design',
    students: 432,
    lessons: 35,
    status: 'Draft'
  },
  {
    id: '5',
    name: 'Machine Learning with Python',
    instructor: 'Dr. Amelia Scott',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=600',
    price: 99,
    category: 'Technology',
    students: 789,
    lessons: 45,
    status: 'Published'
  },
  {
    id: '6',
    name: 'Digital Marketing 101',
    instructor: 'Prof. David Kim',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=600',
    price: 59,
    category: 'Business',
    students: 567,
    lessons: 24,
    status: 'Published'
  }
]

export default function Courses() {
  const navigate = useNavigate();


  const handleAddCourse = () => {
    navigate('/courses/addcourse');
  }
  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold text-[#163f5f]">Courses</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">{mockCourses.length} courses</p>
        </div>
        <AddButton onClick={handleAddCourse}>Add Course</AddButton>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full sm:max-w-100">
          <Search className="w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full h-9.5 bg-white border border-[#163f5f]/15 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/30 transition-colors shadow-[0_2px_10px_rgba(22,63,95,0.02)]"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative">
            <select className="h-9.5 bg-white border border-[#163f5f]/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-[#163f5f]/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]">
              <option>All Categories</option>
              <option>Technology</option>
              <option>Business</option>
              <option>Design</option>
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>

          <div className="relative">
            <select className="h-9.5 bg-white border border-[#163f5f]/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-[#163f5f]/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]">
              <option>All Status</option>
              <option>Published</option>
              <option>Draft</option>
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
