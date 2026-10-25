import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../../../components/ui/Table";
import type { TopReportCourse } from "../../../../../types/report";

export const mockTopCoursesData: TopReportCourse[] = [
  {
    id: "1",
    title: "Web Development Bootcamp",
    instructor: { id: "1", fullName: "John Doe", profilePhoto: null },
    revenue: 1000,
    category: { id: "1", name: "Web Development", slug: "web-development" },
    students: 1000,
    progress: 80,
    avgRating: 4.8,
  },
  {
    id: "2",
    title: "Ethical Hacking Masterclass",
    instructor: { id: "2", fullName: "Jane Smith", profilePhoto: null },
    revenue: 5000,
    category: { id: "2", name: "Security", slug: "security" },
    students: 987,
    progress: 40,
    avgRating: 4.6,
  },
];

const getprogresscolor = (progress: number) => {
  if (progress < 50) {
    return "bg-[#ff4d4f]";
  } else if (progress < 70) {
    return "bg-[#f2a71b]";
  } else {
    return "bg-[#1aa06d]";
  }
};

const columnHelper = createColumnHelper<TopReportCourse>();

const columns: any[] = [
  columnHelper.accessor("title", {
    header: "Course",
    cell: (info) => (
      <span className="font-medium text-primary">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor((col) => col.category?.name, {
    id: "category",
    header: "Category",
    cell: (info) => (
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 rounded-full text-[11.5px] font-bold tracking-wide uppercase bg-gray-100 text-gray-700">
          {info.getValue() || "General"}
        </span>
      </div>
    ),
  }),
  columnHelper.accessor((col) => col.instructor?.fullName, {
    id: "instructor",
    header: "Instructor",
    cell: (info) => {
      const instructor = info.row.original.instructor;
      return (
        <div className="flex items-center gap-2">
          {instructor?.profilePhoto ? (
            <img
              src={instructor.profilePhoto}
              alt={instructor.fullName}
              className="w-7 h-7 rounded-full object-cover"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
              {instructor?.fullName?.charAt(0) || "I"}
            </div>
          )}
          <span className="text-sm text-gray-800">{instructor?.fullName || "N/A"}</span>
        </div>
      );
    },
  }),
  columnHelper.accessor("avgRating", {
    header: "Rating",
    cell: (info) => {
      const rating = info.getValue();
      return (
        <div className="flex items-center gap-1 text-amber-500 font-semibold text-xs">
          <span>★</span>
          <span>{rating !== undefined && rating !== null ? Number(rating).toFixed(1) : "0.0"}</span>
        </div>
      );
    },
  }),
  columnHelper.accessor("students", {
    header: "Students",
    cell: (info) => (
      <span className="text-gray-700 font-medium">{info.getValue()?.toLocaleString() ?? 0}</span>
    ),
  }),
  columnHelper.accessor("revenue", {
    header: "Revenue",
    cell: (info) => (
      <span className="font-semibold text-emerald-600">
        ${info.getValue()?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? "0.00"}
      </span>
    ),
  }),
  columnHelper.accessor("progress", {
    header: "Progress",
    cell: (info) => {
      const progress = info.getValue() ?? 0;
      return (
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-[#f4f7fa] rounded-full overflow-hidden">
            <div
              className={`h-full ${getprogresscolor(progress)} rounded-full`}
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
          <span className="text-xs text-[#4a6680] font-medium w-8">{progress}%</span>
        </div>
      );
    },
  }),
];

interface TopSellingCoursesProps {
  courses?: TopReportCourse[];
}

export default function TopSellingCourses({ courses }: TopSellingCoursesProps) {
  const tableData = courses && courses.length > 0 ? courses : [];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow duration-200">
      <h3 className="text-md font-semibold text-black">Top Selling Courses</h3>
      <p className="text-xs text-gray-500 pb-3">Top courses with highest enrollment</p>
      <Table columns={columns} data={tableData} />
    </div>
  );
}
