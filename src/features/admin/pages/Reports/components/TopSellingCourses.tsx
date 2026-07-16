import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../../../components/ui/Table";

type TopSellingCourse = {
    course:string;
    instructor:string;
    renvue:string;
    category:string;
    studentsNumber:number;
    progress: number

}

export const mockTopCoursesData:TopSellingCourse[]=[{
  course:"web Development",
  instructor:"John Doe",
  renvue:"$1000",
  category:"Web Development",
  studentsNumber:1000,
  progress:80
},
{
  course:"Ethical Hacking",
  instructor:"Jane Smith",
  renvue:"$5000",
  category:"Security",
  studentsNumber:987,
  progress:40
},
{
  course:"Python Programming",
  instructor:"Doe",
  renvue:"$1000",
  category:"AI Development",
  studentsNumber:1000,
  progress:60
},
{
  course:" UI/UX Design",
  instructor:"Jane Smith",
  renvue:"$987",
  category:"Design",
  studentsNumber:987,
  progress:40
},
{
  course:"Digital Marketing",
  instructor:"Michael Brown",
  renvue:"$800",
  category:"Marketing",
  studentsNumber:800,
  progress:50
},]

const getprogresscolor=(progress:number)=>{
    if(progress<50){
        return "bg-[#ff4d4f]"
    }
    else if(progress<70){
        return "bg-[#f2a71b]"
    }
    else{
        return "bg-[#1aa06d]"
    }
}

const columnHelper=createColumnHelper<TopSellingCourse>();
const columns:any[]=[
    columnHelper.accessor(col=>col.course,{header:"Course"}),
    columnHelper.accessor(col=>col.category,{header:"Category", cell:(info)=>(
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase bg-gray-100">{info.getValue()}</span>
      </div>
    )}),
        columnHelper.accessor(col=>col.instructor,{header:"Instructor"}),

    columnHelper.accessor(col=>col.studentsNumber,{header:"Students"}),
        columnHelper.accessor(col=>col.renvue,{header:"Revenue"}),

    columnHelper.accessor(col=>col.progress,{header:"Progress",cell:(info)=>(
      <div className="flex items-center gap-2">
        <div className="w-12 h-1.5 bg-[#f4f7fa] rounded-full ">
          <div 
            className={`h-full ${getprogresscolor(info.getValue())} rounded-full`}
            style={{ width: `${info.getValue()}%` }}
          />
        </div>
        <span className="text-xs text-[#4a6680] font-medium w-8">{info.getValue()}%</span>
      </div>
    )}),
]

export default function TopSellingCourses() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-200">
    <h3 className="text-md font-semibold text-black">Top Selling Courses</h3>
    <p className="text-xs text-gray-500 pb-3">Top 5 courses with highest enrollment</p>
    <Table columns={columns} data={mockTopCoursesData}  />  
    </div>
  )
}
