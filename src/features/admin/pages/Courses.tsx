import { useState, useMemo } from 'react';
import { Search, AlertCircle, RefreshCw, BookOpen } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import AddButton from '../../../components/ui/AddButton';
import Pagination from '../../../components/ui/Pagination';
import { useNavigate } from 'react-router-dom';
import { useCourses } from '../hooks/useCourses';

export default function Courses() {
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(9);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const { data: coursesResponse, isLoading, isError, error, refetch } = useCourses(page, limit);

  const courses = coursesResponse?.data?.courses || [];
  const pagination = coursesResponse?.data?.pagination;

  const handleAddCourse = () => {
    navigate('/courses/addcourse');
  };

  // Filter courses by search term, category, and status
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const title = course.translations?.[0]?.title || '';
      const instructor = course.instructor?.fullName || '';
      const categoryName = course.category?.translations?.[0]?.name || course.category?.slug || '';
      const status = course.status || '';

      const matchesSearch =
        searchTerm.trim() === '' ||
        title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        instructor.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' ||
        categoryName.toLowerCase() === selectedCategory.toLowerCase();

      const matchesStatus =
        selectedStatus === 'all' ||
        status.toLowerCase() === selectedStatus.toLowerCase();

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [courses, searchTerm, selectedCategory, selectedStatus]);

  // Extract unique categories from current courses
  const categoriesList = useMemo(() => {
    const set = new Set<string>();
    courses.forEach((c) => {
      const name = c.category?.translations?.[0]?.name || c.category?.slug;
      if (name) set.add(name);
    });
    return Array.from(set);
  }, [courses]);

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">Courses</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">
            {pagination?.totalItems !== undefined
              ? `${pagination.totalItems} courses total`
              : `${courses.length} courses`}
          </p>
        </div>
        <AddButton onClick={handleAddCourse}>Add Course</AddButton>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full sm:max-w-100">
          <Search className="w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search courses by title or instructor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-9.5 bg-white border border-primary/15 rounded-lg outline-none text-[13px] text-[#1a1a2e] pl-9 pr-4 focus:border-primary/30 transition-colors shadow-[0_2px_10px_rgba(22,63,95,0.02)]"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-primary/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]"
            >
              <option value="all">All Categories</option>
              {categoriesList.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>

          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] pl-4 pr-9 outline-none focus:border-primary/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]"
            >
              <option value="all">All Status</option>
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
            </select>
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] overflow-hidden animate-pulse flex flex-col h-80"
            >
              <div className="h-40 bg-slate-200 w-full"></div>
              <div className="p-5 flex flex-col flex-1 gap-3">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                <div className="mt-auto flex items-center justify-between">
                  <div className="h-3 bg-slate-200 rounded w-1/3"></div>
                  <div className="h-4 bg-slate-200 rounded w-12"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-3">
          <AlertCircle className="w-10 h-10 text-red-500" />
          <h3 className="text-base font-bold text-red-800">Failed to load courses</h3>
          <p className="text-sm text-red-600 max-w-md">
            {(error as Error)?.message || 'Something went wrong while fetching courses from the server.'}
          </p>
          <button
            onClick={() => refetch()}
            className="mt-2 flex items-center gap-2 bg-[#163f5f] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#1a4a70] transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* Courses Grid */}
      {!isLoading && !isError && filteredCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && filteredCourses.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-12 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4 text-[#8b9ab0]">
            <BookOpen className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-[#163f5f] mb-1">No courses found</h3>
          <p className="text-sm text-[#8b9ab0] max-w-sm mb-4">
            {searchTerm || selectedCategory !== 'all' || selectedStatus !== 'all'
              ? 'No courses matched your current filter criteria.'
              : 'There are currently no courses available in the system.'}
          </p>
          {searchTerm || selectedCategory !== 'all' || selectedStatus !== 'all' ? (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedStatus('all');
              }}
              className="text-xs font-semibold text-active hover:underline"
            >
              Clear filters
            </button>
          ) : (
            <AddButton onClick={handleAddCourse}>Add your first course</AddButton>
          )}
        </div>
      )}

      {/* Pagination */}
      {!isLoading && !isError && pagination && (
        <Pagination
          pagination={pagination}
          page={page}
          setPage={setPage}
          itemName="courses"
        />
      )}
    </div>
  );
}
