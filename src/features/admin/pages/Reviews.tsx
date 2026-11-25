import { createColumnHelper } from "@tanstack/react-table";
import {
  Search,
  Star,
  EyeIcon,
  Trash,
  BookOpen,
  GraduationCap,
  Calendar,
  SlidersHorizontal,
  ChevronDown,
  EyeOff,
  Eye,
  Loader2,
  AlertCircle,
  File,
} from "lucide-react";
import { Table } from "../../../components/ui/Table";
import { useState, useMemo, useEffect, useCallback } from "react";
import ViewReviewModal from "../../../components/models/Reviews/ViewReviewModal";
import DeleteModal from "../../../components/models/DeleteModal";
import type { ApiReviewItem, ReviewType } from "../../../types/reviews";
import {
  useGetReviews,
  useDeleteReview,
  useUpdateReviewVisibility,
} from "../hooks/useReviews";
import { useTranslation } from "react-i18next";

const getInitials = (name: string) => {
  return (name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

const columnHelper = createColumnHelper<ApiReviewItem>();

export default function Reviews() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState<"courses" | "teachers" | "sessions">("courses");
  const [courseScope, setCourseScope] = useState<"COURSE" | "TEACHER_COURSE">("COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState<string>("");
  const [hiddenFilter, setHiddenFilter] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);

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

  // Current review type mapped from activeTab and courseScope
  const reviewType: ReviewType = useMemo(() => {
    if (activeTab === "courses") {
      return courseScope; // "COURSE" | "TEACHER_COURSE"
    }
    if (activeTab === "teachers") {
      return "TEACHER";
    }
    return "SESSION";
  }, [activeTab, courseScope]);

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
  });

  // Mutations
  const { mutate: deleteReviewMutation } = useDeleteReview();
  const { mutate: updateVisibilityMutation } = useUpdateReviewVisibility();

  // Extract items list and pagination from response based on reviewType
  const currentCategoryData = useMemo(() => {
    const data = reviewsResponse?.data as any;
    if (!data) return { items: [] as ApiReviewItem[], pagination: undefined };

    // When API returns the 4 review categories
    if (
      data.courseReviews ||
      data.teacherCourseReviews ||
      data.teacherReviews ||
      data.sessionReviews
    ) {
      if (reviewType === "COURSE") {
        return {
          items: (data.courseReviews?.items || []) as ApiReviewItem[],
          pagination: data.courseReviews?.pagination,
        };
      }
      if (reviewType === "TEACHER_COURSE") {
        return {
          items: (data.teacherCourseReviews?.items || []) as ApiReviewItem[],
          pagination: data.teacherCourseReviews?.pagination,
        };
      }
      if (reviewType === "TEACHER") {
        return {
          items: (data.teacherReviews?.items || []) as ApiReviewItem[],
          pagination: data.teacherReviews?.pagination,
        };
      }
      if (reviewType === "SESSION") {
        const sessionList = data.sessionReviews?.items;
        if (Array.isArray(sessionList) && sessionList.length > 0) {
          return {
            items: sessionList as ApiReviewItem[],
            pagination: data.sessionReviews?.pagination,
          };
        }
        return {
          items: (data.teacherReviews?.items || []) as ApiReviewItem[],
          pagination: data.teacherReviews?.pagination,
        };
      }
    }

    // Backwards compatibility with previous split (courses / sessions)
    if (data.courses || data.sessions) {
      if (reviewType === "COURSE" || reviewType === "TEACHER_COURSE") {
        return {
          items: (data.courses?.items || []) as ApiReviewItem[],
          pagination: data.courses?.pagination,
        };
      }
      return {
        items: (data.sessions?.items || []) as ApiReviewItem[],
        pagination: data.sessions?.pagination,
      };
    }

    // Fallback if API returns flat items array
    if ("items" in data && Array.isArray(data.items)) {
      return {
        items: data.items as ApiReviewItem[],
        pagination: data.pagination,
      };
    }
    if (Array.isArray(data)) {
      return {
        items: data as ApiReviewItem[],
        pagination: undefined,
      };
    }

    return { items: [] as ApiReviewItem[], pagination: undefined };
  }, [reviewsResponse, reviewType]);

  const reviewsList = currentCategoryData.items;
  const paginationData = currentCategoryData.pagination;
  const totalItems = paginationData?.totalItems ?? reviewsList.length;
  const totalPages = paginationData?.totalPages ?? Math.max(1, Math.ceil(totalItems / 10));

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

  const handleToggleVisibility = useCallback((review: ApiReviewItem) => {
    updateVisibilityMutation({
      id: review.id,
      type: reviewType,
      isHidden: !review.isHidden,
    });
  }, [updateVisibilityMutation, reviewType]);

  // Search placeholder based on active context
  const searchPlaceholder = useMemo(() => {
    if (activeTab === "courses") {
      return courseScope === "COURSE"
        ? t("reviews.searchPlatformPlaceholder")
        : t("reviews.searchTeacherPlaceholder");
    }
    if (activeTab === "teachers") {
      return t("reviews.searchTeacherPlaceholder");
    }
    return t("reviews.searchPlaceholder");
  }, [activeTab, courseScope, t]);

  // Table Columns
  const columns = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const baseColumns: any[] = [
      columnHelper.accessor("student", {
        header: t("reviews.colStudent"),
        cell: (info) => {
          const student = info.getValue();
          const fullName = student?.fullName || "Student";
          const email = student?.email;
          return (
            <div className="flex items-center gap-3 min-w-35">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold shrink-0">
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

    // Show Teacher column when viewing teacher-related reviews
    if (reviewType !== "COURSE") {
      baseColumns.push(
        columnHelper.accessor("teacher" as any, {
          header: t("reviews.colTeacher"),
          cell: (info) => {
            const review = info.row.original as any;
            const teacher: any = review?.teacher || review?.course?.teacher;
            const teacherName =
              teacher?.user?.fullName ||
              teacher?.fullName ||
              (typeof teacher === "string" ? teacher : "Instructor");
            const headline = teacher?.headline || teacher?.subject;
            return (
              <div className="flex flex-col gap-0.5 max-w-50">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary truncate">
                  <GraduationCap className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                  <span className="truncate">{teacherName}</span>
                </div>
                {headline && (
                  <span className="text-[10px] text-[#8b9ab0] truncate">
                    {headline}
                  </span>
                )}
              </div>
            );
          },
        })
      );
    }

    // Show Course column for Platform Courses and Teacher Courses
    if (reviewType === "COURSE" || reviewType === "TEACHER_COURSE") {
      baseColumns.push(
        columnHelper.accessor("course" as any, {
          header: t("reviews.colCourse"),
          cell: (info) => {
            const course: any = info.getValue();
            if (!course) return <span className="text-xs text-[#8b9ab0]">—</span>;

            const title =
              course?.name ||
              course?.translations?.find((tr: any) => tr.locale === i18n.language)?.title ||
              course?.translations?.find((tr: any) => tr.locale === "en")?.title ||
              course?.translations?.[0]?.title ||
              (typeof course === "string" ? course : "Course");

            const instructorName = course?.instructor?.fullName;

            return (
              <div className="flex flex-col gap-0.5 max-w-50">
                <span className="text-xs font-semibold text-[#1a1a2e] truncate" title={title}>
                  {title}
                </span>
                {instructorName && reviewType === "COURSE" && (
                  <span className="text-[10px] text-[#8b9ab0] truncate">
                    {instructorName}
                  </span>
                )}
              </div>
            );
          },
        })
      );
    }

    baseColumns.push(
      columnHelper.accessor("rating", {
        header: t("reviews.colRating"),
        cell: (info) => (
          <span className="text-xs text-[#4a6680] flex flex-row gap-1 items-center font-bold">
            <Star className="text-yellow-400 w-3.5 h-3.5" fill="currentColor" />
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor("comment", {
        header: t("reviews.colFeedback"),
        cell: (info) => {
          const text = info.getValue() || "—";
          return (
            <div
              className="text-xs text-[#4a6680] max-w-55 sm:max-w-70 truncate"
              title={text}
            >
              {text}
            </div>
          );
        },
      }),
      columnHelper.accessor("createdAt", {
        header: t("reviews.colDate"),
        cell: (info) => {
          const raw = info.getValue();
          const locale = i18n.language.startsWith("ar") ? "ar-EG" : "en-US";
          const formatted = raw
            ? new Date(raw).toLocaleDateString(locale, {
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
        header: t("reviews.colStatus"),
        cell: (info) => {
          const isHidden = info.getValue();
          return isHidden ? (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-50 text-amber-600 border border-amber-200">
              {t("reviews.hidden")}
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20">
              {t("reviews.visible")}
            </span>
          );
        },
      }),
      columnHelper.display({
        id: "actions",
        header: t("reviews.colActions"),
        cell: (info) => {
          const review = info.row.original;
          return (
            <div className="flex items-center gap-2 text-[#b0c0d0]">
              <button
                onClick={() => handleViewClick(review)}
                className="hover:text-[#163f5f] transition-colors cursor-pointer p-1.5 rounded-lg hover:bg-slate-50"
                aria-label={t("reviews.viewDetails")}
                title={t("reviews.viewDetails")}
              >
                <File className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleToggleVisibility(review)}
                className="hover:text-[#163f5f] transition-colors cursor-pointer p-1.5 rounded-lg hover:bg-slate-50"
                aria-label={review.isHidden ? t("reviews.makeVisible") : t("reviews.hideReview")}
                title={review.isHidden ? t("reviews.makeVisible") : t("reviews.hideReview")}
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
                aria-label={t("reviews.deleteReview")}
                title={t("reviews.deleteReview")}
              >
                <Trash className="w-4 h-4" />
              </button>
            </div>
          );
        },
      })
    );

    return baseColumns;
  }, [reviewType, handleToggleVisibility, t, i18n.language]);

  return (
    <div className="flex flex-col gap-5 w-full pt-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#163f5f] tracking-tight">
            {t("reviews.title")}
          </h1>
          <p className="text-[#8b9ab0] text-xs font-medium mt-0.5">
            {t("reviews.reviewsFound", { count: totalItems })}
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
              <Search className="w-4 h-4 text-[#8b9ab0] absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl ps-9 pe-4 py-2 text-xs text-slate-800 placeholder:text-gray-400 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all"
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Rating Filter */}
              <div className="relative sm:w-36 shrink-0">
                <select
                  value={ratingFilter}
                  onChange={(e) => {
                    setRatingFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl ps-8 pe-7 py-2 text-xs font-semibold text-slate-700 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all appearance-none cursor-pointer"
                >
                  <option value="">{t("reviews.allRatings")}</option>
                  <option value="5">{t("reviews.stars", { count: 5 })}</option>
                  <option value="4">{t("reviews.stars", { count: 4 })}</option>
                  <option value="3">{t("reviews.stars", { count: 3 })}</option>
                  <option value="2">{t("reviews.stars", { count: 2 })}</option>
                  <option value="1">{t("reviews.oneStar")}</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2.5 text-yellow-400">
                  <Star className="w-3.5 h-3.5" fill="currentColor" />
                </div>
                <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-2 text-gray-400">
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
                  className="w-full bg-[#f8fafc] border border-gray-200/80 rounded-xl ps-8 pe-7 py-2 text-xs font-semibold text-slate-700 outline-none focus:bg-white focus:border-[#163f5f]/30 transition-all appearance-none cursor-pointer"
                >
                  <option value="">{t("reviews.allStatuses")}</option>
                  <option value="false">{t("reviews.visibleOnly")}</option>
                  <option value="true">{t("reviews.hiddenOnly")}</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2.5 text-gray-400">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </div>
                <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-2 text-gray-400">
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>

          {/* 3 Main Tabs Switcher + Sub-selector for Courses */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* 3 Main Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-[#f4f7fa] border border-gray-200/60 rounded-2xl w-fit">
              {/* Tab 1: Courses */}
              <button
                type="button"
                onClick={() => {
                  setActiveTab("courses");
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "courses"
                    ? "bg-white text-[#163f5f] shadow-xs"
                    : "text-[#8b9ab0] hover:text-[#163f5f]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t("reviews.courses")}</span>
              </button>

              {/* Tab 2: Teachers */}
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
                <span>{t("reviews.teachers")}</span>
              </button>

              {/* Tab 3: Sessions */}
              <button
                type="button"
                onClick={() => {
                  setActiveTab("sessions");
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "sessions"
                    ? "bg-white text-[#163f5f] shadow-xs"
                    : "text-[#8b9ab0] hover:text-[#163f5f]"
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{t("reviews.sessions")}</span>
              </button>
            </div>

            {/* Sub-selector inside Courses Tab: Platform vs Teacher Courses */}
            {activeTab === "courses" && (
              <div className="flex items-center gap-1 p-1 bg-[#f4f7fa] border border-gray-200/60 rounded-2xl w-fit animate-in fade-in duration-200">
                <button
                  type="button"
                  onClick={() => {
                    setCourseScope("COURSE");
                    setCurrentPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    courseScope === "COURSE"
                      ? "bg-white text-[#163f5f] shadow-xs"
                      : "text-[#8b9ab0] hover:text-[#163f5f]"
                  }`}
                >
                  {t("reviews.platformCourses")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCourseScope("TEACHER_COURSE");
                    setCurrentPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    courseScope === "TEACHER_COURSE"
                      ? "bg-white text-[#163f5f] shadow-xs"
                      : "text-[#8b9ab0] hover:text-[#163f5f]"
                  }`}
                >
                  {t("reviews.teachersCourses")}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Table View / Loading / Error State */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-[#163f5f]" />
            <p className="text-xs font-semibold">{t("reviews.loadingReviews")}</p>
          </div>
        ) : isError ? (
          <div className="py-16 flex flex-col items-center justify-center gap-2 text-red-500">
            <AlertCircle className="w-8 h-8" />
            <p className="text-xs font-bold">{t("reviews.failedLoad")}</p>
          </div>
        ) : reviewsList.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center gap-2 text-slate-400">
            <p className="text-sm font-semibold">{t("reviews.noReviews")}</p>
            <p className="text-xs text-slate-400">{t("reviews.adjustFilters")}</p>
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
