import { Search, Edit, EyeIcon, Trash } from 'lucide-react'
import AddButton from '../../../components/ui/AddButton'
import { useNavigate } from 'react-router-dom'
import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../components/ui/Table";

export type Course = {
  id: string;
  name: string;
  instructor: string;
  image: string;
  price: number;
  category: string;
  students: number;
  lessons: number;
  status: string;
}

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

const columnHelper = createColumnHelper<Course>();

const getStatusColor = (status: string) => {
    switch (status) {
        case 'Published': return 'bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20 shadow-[0_2px_10px_rgba(26,160,109,0.1)]'
        case 'Draft': return 'bg-[#f4f7fa] text-[#8b9ab0] border border-[#8b9ab0]/20'
        default: return 'bg-gray-100 text-gray-800 border border-gray-200'
    }
}

export default function Courses() {
  const navigate = useNavigate();

  const handleAddCourse = () => {
    navigate('/courses/addcourse');
  }

  const columns: any[] = [
      columnHelper.accessor("name", {
          header: "Course",
          cell: (info) => (
              <div className="flex items-center gap-3">
                  <img src={info.row.original.image} alt={info.getValue()} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex flex-col">
                      <span className="text-[13px] font-bold text-[#1a1a2e] line-clamp-1">{info.getValue()}</span>
                      <span className="text-[11px] font-medium text-[#8b9ab0]">{info.row.original.category}</span>
                  </div>
              </div>
          )
      }),
      columnHelper.accessor("instructor", {
          header: "Instructor",
          cell: (info) => (
              <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
          )
      }),
      columnHelper.accessor("price", {
          header: "Price",
          cell: (info) => (
              <span className="text-[13px] font-bold text-[#1a1a2e]">${info.getValue()}</span>
          )
      }),
      columnHelper.accessor("students", {
          header: "Students",
          cell: (info) => (
              <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
          )
      }),
      columnHelper.accessor("lessons", {
          header: "Lessons",
          cell: (info) => (
              <span className="text-[13px] font-medium text-[#4a5568]">{info.getValue()}</span>
          )
      }),
      columnHelper.accessor("status", {
          header: "Status",
          cell: (info) => (
              <div className="flex items-center">
                  <span className={`px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase ${getStatusColor(info.getValue())}`}>
                      {info.getValue()}
                  </span>
              </div>)
      }),
      columnHelper.display({
          id: 'actions',
          header: 'ACTIONS',
          cell: () => (
              <div className="flex items-center gap-3 text-[#b0c0d0]">
                  <button className="hover:text-[#163f5f] transition-colors" aria-label="View">
                      <EyeIcon className='w-4 h-4' />
                  </button>
                  <button className="hover:text-[#163f5f] transition-colors" aria-label="Edit">
                      <Edit className='w-4 h-4' />
                  </button>
                  <button className="hover:text-red-500 transition-colors" aria-label="Delete">
                      <Trash className='w-4 h-4' />
                  </button>
              </div>
          ),
      }),
  ]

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

      {/* Table Container */}
      <div className="flex flex-col bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] mt-2">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 border-b border-[#163f5f]/10">
          <div className="relative w-full sm:max-w-200">
            <Search className="w-4 h-4 text-[#8b9ab0] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses..."
              className="w-full h-10 bg-[#f8fafc] border border-[#163f5f]/10 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-[#163f5f]/30 focus:bg-white transition-colors"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative">
              <select className="h-10 bg-white border border-[#163f5f]/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-[#163f5f]/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]">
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
              <select className="h-10 bg-white border border-[#163f5f]/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-[#163f5f]/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]">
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
        
        {/* Table */}
        <Table data={mockCourses} columns={columns} pagination={true} pageSize={8} />
      </div>
    </div>
  )
}
