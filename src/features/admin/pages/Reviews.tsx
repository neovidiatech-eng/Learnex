import { createColumnHelper } from "@tanstack/react-table";
import {
  Search,
  Star,
  EyeIcon,
  Trash,
  BookOpen,
  GraduationCap,
  SlidersHorizontal,
  ChevronDown,
  EyeOff,
  Eye,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { useState, useMemo, useEffect } from "react";
import ViewReviewModal from "../../../components/models/Reviews/ViewReviewModal";
import DeleteModal from "../../../components/models/DeleteModal";
import type { ApiReviewItem, ReviewType } from "../../../types/reviews";
import {
  useGetReviews,
  useDeleteReview,
  useUpdateReviewVisibility,
} from "../hooks/useReviews";
import { useTeachers } from "../hooks/useTeachers";
import { useCourses } from "../hooks/useCourses";

const getInitials = (name: string) => {
  return (name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

const columnHelper = createColumnHelper<ApiReviewItem>();

export default function Reviews() {
  const [activeTab, setActiveTab] = useState<"platform" | "teachers">("platform");
  const [searchTerm, setSearchTerm] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState<string>("");
  const [hiddenFilter, setHiddenFilter] = useState<string>("");
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>("");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch teachers for filter
  const { data: teachersData, isLoading: isTeachersLoading } = useTeachers("1", "100");
  const teachers: any[] = useMemo(() => {
    if (Array.isArray(teachersData?.data?.teachers)) return teachersData.data.teachers;
    if (Array.isArray(teachersData?.data)) return teachersData.data;
    if (Array.isArray((teachersData as any)?.teachers)) return (teachersData as any).teachers;
    return [];
  }, [teachersData]);

  // Fetch courses for filter
  const { data: coursesData, isLoading: isCoursesLoading } = useCourses(1, 100);
  const courses: any[] = useMemo(() => {
    if (Array.isArray(coursesData?.data?.courses)) return coursesData.data.courses;
    if (Array.isArray(coursesData?.data)) return coursesData.data;
    if (Array.isArray((coursesData as any)?.courses)) return (coursesData as any).courses;
    return [];
  }, [coursesData]);

  const [selectedReview, setSelectedReview] = useState<ApiReviewItem | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Current review type based on tab
  const reviewType: ReviewType = activeTab === "platform" ? "COURSE" : "TEACHER";

  // Backend Hook Call
  const {
    data: reviewsResponse,
    isLoading,
    isError,
  } = useGetReviews({
    page: currentPage,
    limit: 10,
    search: debounceSearch || undefined,
    type: reviewType,
    rating: ratingFilter ? Number(ratingFilter) : undefined,
    isHidden: hiddenFilter !== "" ? hiddenFilter === "true" : undefined,
    teacherId: selectedTeacherId || undefined,
    courseId: selectedCourseId || undefined,
  });

  // Mutations
  const { mutate: deleteReviewMutation } = useDeleteReview();
  const { mutate: updateVisibilityMutation } = useUpdateReviewVisibility();

  // Extract items list and pagination from response
  const reviewsList: ApiReviewItem[] = useMemo(() => {
    if (Array.isArray(reviewsResponse?.data?.items)) {
      return reviewsResponse.data.items;
    }
    if (Array.isArray(reviewsResponse?.data)) {
      return reviewsResponse.data;
    }
    return [];
  }, [reviewsResponse]);

  const paginationData = reviewsResponse?.data?.pagination;
  const totalItems = paginationData?.totalItems ?? reviewsList.length;
  const totalPages = paginationData?.totalPages ?? Math.ceil(totalItems / 5) ?? 1;

  const handleViewClick = (review: ApiReviewItem) => {
    setSelectedReview(review);
    setIsViewModalOpen(true);
  };

  const handleDeleteClick = (review: ApiReviewItem) => {
    setSelectedReview(review);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedReview?.id) {
      deleteReviewMutation({
        id: selectedReview.id,
        type: reviewType,
      });
      setIsDeleteModalOpen(false);
      setSelectedReview(null);
    }
  };

  const handleToggleVisibility = (review: ApiReviewItem) => {
    updateVisibilityMutation({
      id: review.id,
      type: reviewType,
      isHidden: !review.isHidden,
    });
  };

  // Table Columns
  const columns = useMemo(() => {
    const baseColumns: any[] = [
      columnHelper.accessor("student", {
        header: "STUDENT",
        cell: (info) => {
          const student = info.getValue();
          const fullName = student?.fullName || "Student";
          const email = student?.email;
          return (
            <div className="flex items-center gap-3 min-w-[140px]">
              <div className="w-8 h-8 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                {getInitials(fullName)}
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-semibold text-[#1a1a2e] text-xs truncate">
                  {fullName}
                </span>
                {email && (
                  <span className="text-[10px] text-[#8b9ab0] truncate">
                    {email}
                  </span>
                )}
              </div>
            </div>
          );
        },
      }),
    ];

    if (activeTab === "teachers") {
      baseColumns.push(
        columnHelper.accessor("teacher", {
          header: "TEACHER",
          cell: (info) => {
            const teacher = info.getValue();
            const teacherName =
              teacher?.fullName ||
              teacher?.user?.fullName ||
              (typeof teacher === "string" ? teacher : "Instructor");
            return (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#163f5f]">
                <GraduationCap className="w-3.5 h-3.5 text-[#163f5f]/70 shrink-0" />
                <span className="truncate">{teacherName}</span>
              </div>
            );
          },
        })
      );
    }

    baseColumns.push(
      columnHelper.accessor("course", {
        header: "COURSE",
        cell: (info) => {
          const course = info.getValue();
          const title =
            course?.translations?.find((t) => t.locale === "en")?.title ||
            course?.translations?.[0]?.title ||
            (typeof course === "string" ? course : "Course");

          return (
            <div className="flex flex-col gap-0.5 max-w-[200px]">
              <span className="text-xs font-semibold text-[#1a1a2e] truncate" title={title}>
                {title}
              </span>
            </div>
          );
        },
      }),
      columnHelper.accessor("rating", {
        header: "RATING",
        cell: (info) => (
          <span className="text-xs text-[#4a6680] flex flex-row gap-1 items-center font-bold">
            <Star className="text-yellow-400 w-3.5 h-3.5" fill="currentColor" />
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor("comment", {
        header: "FEEDBACK",
        cell: (info) => {
          const text = info.getValue() ||"—";
          return (
            <div
              className="text-xs text-[#4a6680] max-w-[220px] sm:max-w-[280px] truncate"
              title={text}
            >
              {text}
            </div>
          );
        },
      }),
      columnHelper.accessor("createdAt", {
        header: "DATE",
        cell: (info) => {
          const raw = info.getValue();
          const formatted = raw
            ? new Date(raw).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "—";
          return (
            <span className="text-xs text-[#8b9ab0] font-medium whitespace-nowrap">
              {formatted}
            </span>
          );
        },
      }),
      columnHelper.accessor("isHidden", {
        header: "STATUS",
        cell: (info) => {
          const isHidden = info.getValue();
          return isHidden ? (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-50 text-amber-600 border border-amber-200">
              Hidden
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20">
              Visible
            </span>
          );
        },
      }),
      columnHelper.display({
        id: "actions",
        header: "ACTIONS",
        cell: (info) => {
          const review = info.row.original;
          return (
            <div className="flex items-center gap-2 text-[#b0c0d0]">
              <button
                onClick={() => handleViewClick(review)}
                className="hover:text-[#163f5f] transition-colors cursor-pointer p-1.5 rounded-lg hover:bg-slate-50"
                aria-label="View Review"
                title="View Details"
              >
                <EyeIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleToggleVisibility(review)}
                className="hover:text-[#163f5f] transition-colors cursor-pointer p-1.5 rounded-lg hover:bg-slate-50"
                aria-label={review.isHidden ? "Make Visible" : "Hide Review"}
                title={review.isHidden ? "Make Visible" : "Hide Review"}
              >
                {review.isHidden ? (
                  <EyeOff className="w-4 h-4 text-amber-500" />
                ) : (
                  <Eye className="w-4 h-4 text-slate-400" />
                )}
              </button>
              <button
                onClick={() => handleDeleteClick(review)}
                className="hover:text-red-500 transition-colors cursor-pointer p-1.5 rounded-lg hover:bg-red-50"
                aria-label="Delete Review"
                title="Delete Review"
              >
                <Trash className="w-4 h-4" />
              </button>
            </div>
          );
        },
      })
    );

    return baseColumns;
  }, [activeTab]);

  return (
    <div dir="ltr" className="flex flex-col gap-5 w-full pt-4 text-left animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#163f5f] tracking-tight">
            Reviews & Ratings
          </h1>
          <p className="text-[#8b9ab0] text-xs font-medium mt-0.5">
            {totalItems} {activeTab === "platform" ? "Platform course" : "Teacher course"} reviews found
          </p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="flex flex-col bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] overflow-hidden">
        {/* Filters & Tabs Toolbar */}
        <div className="p-4 border-b border-gray-100 flex flex-col gap-3.5">
          {/* Top Row: Search and Status / Rating Filters */}
          <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3">
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8b9ab0] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  activeTab === "platform"
                    ? "Search reviews by student or course..."
                    : "Search reviews by student, teacher or course..."
                }
                className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 placeholder:text-gray-400 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all"
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Teacher Filter */}
              <div className="relative sm:w-44 shrink-0">
                <select
                  value={selectedTeacherId}
                  onChange={(e) => {
                    setSelectedTeacherId(e.target.value);
                    setCurrentPage(1);
                  }}
                  disabled={isTeachersLoading}
                  className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl pl-8 pr-7 py-2 text-xs font-semibold text-slate-700 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all appearance-none cursor-pointer disabled:opacity-60"
                >
                  <option value="">All Teachers</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.user?.fullName || teacher.fullName || "Teacher"}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-gray-400">
                  <GraduationCap className="w-3.5 h-3.5" />
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-400">
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Course Filter */}
              <div className="relative sm:w-44 shrink-0">
                <select
                  value={selectedCourseId}
                  onChange={(e) => {
                    setSelectedCourseId(e.target.value);
                    setCurrentPage(1);
                  }}
                  disabled={isCoursesLoading}
                  className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl pl-8 pr-7 py-2 text-xs font-semibold text-slate-700 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all appearance-none cursor-pointer disabled:opacity-60"
                >
                  <option value="">All Courses</option>
                  {courses.map((course) => {
                    const title =
                      course.translations?.find((t: any) => t.locale === "en")?.title ||
                      course.translations?.[0]?.title ||
                      course.title ||
                      "Course";
                    return (
                      <option key={course.id} value={course.id}>
                        {title}
                      </option>
                    );
                  })}
                </select>
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-gray-400">
                  <BookOpen className="w-3.5 h-3.5" />
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-400">
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Rating Filter */}
              <div className="relative sm:w-36 shrink-0">
                <select
                  value={ratingFilter}
                  onChange={(e) => {
                    setRatingFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl pl-8 pr-7 py-2 text-xs font-semibold text-slate-700 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all appearance-none cursor-pointer"
                >
                  <option value="">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-yellow-400">
                  <Star className="w-3.5 h-3.5" fill="currentColor" />
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-400">
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Visibility Filter */}
              <div className="relative sm:w-36 shrink-0">
                <select
                  value={hiddenFilter}
                  onChange={(e) => {
                    setHiddenFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl pl-8 pr-7 py-2 text-xs font-semibold text-slate-700 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all appearance-none cursor-pointer"
                >
                  <option value="">All Statuses</option>
                  <option value="false">Visible Only</option>
                  <option value="true">Hidden Only</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-gray-400">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-400">
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Under Search on the Left: Segmented Two Tabs Switcher */}
          <div className="flex items-center justify-start">
            <div className="flex items-center gap-1.5 p-1 bg-[#f4f7fa] border border-gray-200/60 rounded-2xl w-fit">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("platform");
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "platform"
                    ? "bg-white text-[#163f5f] shadow-xs"
                    : "text-[#8b9ab0] hover:text-[#163f5f]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Platform Courses</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("teachers");
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "teachers"
                    ? "bg-white text-[#163f5f] shadow-xs"
                    : "text-[#8b9ab0] hover:text-[#163f5f]"
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Teachers Courses</span>
              </button>
            </div>
          </div>
        </div>

        {/* Table View / Loading / Error State */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-[#163f5f]" />
            <p className="text-xs font-semibold">Loading reviews...</p>
          </div>
        ) : isError ? (
          <div className="py-16 flex flex-col items-center justify-center gap-2 text-red-500">
            <AlertCircle className="w-8 h-8" />
            <p className="text-xs font-bold">Failed to load reviews from server.</p>
          </div>
        ) : reviewsList.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center gap-2 text-slate-400">
            <p className="text-sm font-semibold">No reviews found.</p>
            <p className="text-xs text-slate-400">Try adjusting your filters or search keywords.</p>
          </div>
        ) : (
          <Table
            data={reviewsList}
            columns={columns}
            pagination={true}
            manualPagination={true}
            pageCount={totalPages}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
            totalItems={totalItems}
            pageSize={10}
          />
        )}
      </div>

      {/* View Review Modal */}
      <ViewReviewModal
        isOpen={isViewModalOpen}
        reviewId={selectedReview?.id}
        type={reviewType}
        review={selectedReview}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedReview(null);
        }}
      />

      {/* Delete Review Modal */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        name={selectedReview?.student?.fullName || "Review"}
        onDelete={handleConfirmDelete}
      />
    </div>
  );
}