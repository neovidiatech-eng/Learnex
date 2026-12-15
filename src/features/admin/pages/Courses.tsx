import { useState, useMemo } from 'react';
import { Search, AlertCircle, RefreshCw, BookOpen, GraduationCap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import CourseCard from '../components/CourseCard';
import TeacherCourseCard from '../components/TeacherCourseCard';
import AddButton from '../../../components/ui/AddButton';
import Pagination from '../../../components/ui/Pagination';
import { useNavigate } from 'react-router-dom';
import { useCourses, useTeacherCourses } from '../hooks/useCourses';

export default function Courses() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');

  const [activeTab, setActiveTab] = useState<'admin' | 'teacher'>('admin');
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(9);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Queries
  const {
    data: adminCoursesResponse,
    isLoading: isLoadingAdmin,
    isError: isErrorAdmin,
    error: errorAdmin,
    refetch: refetchAdmin,
  } = useCourses(page, limit, undefined, { enabled: activeTab === 'admin' });

  const {
    data: teacherCoursesResponse,
    isLoading: isLoadingTeacher,
    isError: isErrorTeacher,
    error: errorTeacher,
    refetch: refetchTeacher,
  } = useTeacherCourses(page, limit, undefined, { enabled: activeTab === 'teacher' });

  const adminCourses = adminCoursesResponse?.data?.courses || [];
  const teacherCourses = teacherCoursesResponse?.data?.courses || [];

  const isLoading = activeTab === 'admin' ? isLoadingAdmin : isLoadingTeacher;
  const isError = activeTab === 'admin' ? isErrorAdmin : isErrorTeacher;
  const error = activeTab === 'admin' ? errorAdmin : errorTeacher;
  const refetch = activeTab === 'admin' ? refetchAdmin : refetchTeacher;
  const pagination =
    activeTab === 'admin'
      ? adminCoursesResponse?.data?.pagination
      : teacherCoursesResponse?.data?.pagination;

  const handleTabChange = (tab: 'admin' | 'teacher') => {
    setActiveTab(tab);
    setPage(1);
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedSubject('all');
    setSelectedStatus('all');
  };

  const handleAddCourse = () => {
    navigate('/courses/addcourse');
  };

    // Filter Admin Courses
  const filteredAdminCourses = useMemo(() => {
    const currentLang = i18n.language?.startsWith("ar") ? "ar" : (i18n.language?.startsWith("fr") ? "fr" : "en");

    return adminCourses.filter((course) => {
      const matchingTrans =
        course.translations?.find((t) => t.locale === currentLang) ||
        course.translations?.find((t) => t.title) ||
        course.translations?.[0];
      const title = matchingTrans?.title || (course as any).title || '';
      const instructor = course.instructor?.fullName || '';
      const matchingCatTrans =
        course.category?.translations?.find((t) => t.locale === currentLang) ||
        course.category?.translations?.[0];
      const categoryName = matchingCatTrans?.name || course.category?.slug || '';
      const status = course.status || '';

      const matchesSearch =
        searchTerm.trim() === '' ||
        title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        Boolean(course.translations?.some((t) => t.title?.toLowerCase().includes(searchTerm.toLowerCase())));

      const matchesCategory =
        selectedCategory === 'all' ||
        categoryName.toLowerCase() === selectedCategory.toLowerCase();

      const matchesStatus =
        selectedStatus === 'all' ||
        status.toLowerCase() === selectedStatus.toLowerCase();

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [adminCourses, searchTerm, selectedCategory, selectedStatus, i18n.language]);

    // Extract unique categories from admin courses
  const categoriesList = useMemo(() => {
    const currentLang = i18n.language?.startsWith("ar") ? "ar" : (i18n.language?.startsWith("fr") ? "fr" : "en");
    const set = new Set<string>();
    adminCourses.forEach((c) => {
      const matchingCatTrans =
        c.category?.translations?.find((t) => t.locale === currentLang) ||
        c.category?.translations?.[0];
      const name = matchingCatTrans?.name || c.category?.slug;
      if (name) set.add(name);
    });
    return Array.from(set);
  }, [adminCourses, i18n.language]);

  // Filter Teacher Courses
  const filteredTeacherCourses = useMemo(() => {
    return teacherCourses.filter((course) => {
      const name = course.name || '';
      const teacherName = (course.teacher as any)?.fullName || course.teacher?.user?.fullName || '';
      const subject = course.teacher?.subject || '';
      const status = course.status || '';

      const matchesSearch =
        searchTerm.trim() === '' ||
        name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSubject =
        selectedSubject === 'all' ||
        subject.toLowerCase() === selectedSubject.toLowerCase();

      const matchesStatus =
        selectedStatus === 'all' ||
        status.toLowerCase() === selectedStatus.toLowerCase();

      return matchesSearch && matchesSubject && matchesStatus;
    });
  }, [teacherCourses, searchTerm, selectedSubject, selectedStatus]);

  // Extract unique subjects from teacher courses
  const subjectsList = useMemo(() => {
    const set = new Set<string>();
    teacherCourses.forEach((c) => {
      if (c.teacher?.subject) set.add(c.teacher.subject);
    });
    return Array.from(set);
  }, [teacherCourses]);

  const hasFilterActive =
    searchTerm.trim() !== '' ||
    selectedStatus !== 'all' ||
    (activeTab === 'admin' ? selectedCategory !== 'all' : selectedSubject !== 'all');

  const currentCount =
    activeTab === 'admin' ? filteredAdminCourses.length : filteredTeacherCourses.length;

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">{t('courses.title')}</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">
            {pagination?.totalItems !== undefined
              ? `${pagination.totalItems} ${t('courses.title')}`
              : `${currentCount} ${t('courses.title')}`}
          </p>
        </div>
        {activeTab === 'admin' && (
          <AddButton onClick={handleAddCourse}>{t('courses.addCourse')}</AddButton>
        )}
      </div>

      {/* Tabs Switcher: Admin Courses vs Teacher Courses */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-[#f4f7fa] border border-gray-200/60 rounded-2xl w-fit">
          <button
            type="button"
            onClick={() => handleTabChange('admin')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-white text-primary shadow-xs'
                : 'text-[#8b9ab0] hover:text-primary'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('courses.platformCourses', 'Platform Courses')}</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('teacher')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'teacher'
                ? 'bg-white text-primary shadow-xs'
                : 'text-[#8b9ab0] hover:text-primary'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t('courses.teachersCourses', 'Teacher Courses')}</span>
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full sm:max-w-100">
          <Search className={`w-4 h-4 text-[#8b9ab0] absolute top-1/2 -translate-y-1/2 ${isRtl ? 'right-3.5' : 'left-3.5'}`} />
          <input
            type="text"
            placeholder={
              activeTab === 'admin'
                ? t('courses.searchAdminPlaceholder', 'Search platform courses by title or instructor...')
                : t('courses.searchTeacherPlaceholder', 'Search teacher courses by title, teacher, or subject...')
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full h-9.5 bg-white border border-primary/15 rounded-lg outline-none text-[13px] text-[#1a1a2e] ${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} focus:border-primary/30 transition-colors shadow-[0_2px_10px_rgba(22,63,95,0.02)]`}
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Category or Subject Dropdown */}
          {activeTab === 'admin' ? (
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] ${isRtl ? 'pr-4 pl-9' : 'pl-4 pr-9'} outline-none focus:border-primary/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]`}
              >
                <option value="all">{t('common.allCategories')}</option>
                {categoriesList.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <svg
                className={`absolute ${isRtl ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none`}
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
          ) : (
            <div className="relative">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className={`h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] ${isRtl ? 'pr-4 pl-9' : 'pl-4 pr-9'} outline-none focus:border-primary/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]`}
              >
                <option value="all">{t('courses.allSubjects', 'All Subjects')}</option>
                {subjectsList.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
              <svg
                className={`absolute ${isRtl ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none`}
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
          )}

          {/* Status Dropdown */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={`h-9.5 bg-white border border-primary/15 rounded-lg text-[13px] font-medium text-[#4a6680] ${isRtl ? 'pr-4 pl-9' : 'pl-4 pr-9'} outline-none focus:border-primary/30 appearance-none cursor-pointer shadow-[0_2px_10px_rgba(22,63,95,0.02)]`}
            >
              <option value="all">{t('common.allStatus')}</option>
              {activeTab === 'admin' ? (
                <>
                  <option value="PUBLISHED">{t('courses.published', 'Published')}</option>
                  <option value="DRAFT">{t('courses.draft', 'Draft')}</option>
                  <option value="SCHEDULED">{t('courses.scheduled', isRtl ? 'مجدول' : 'Scheduled')}</option>
                  <option value="ARCHIVED">{t('courses.archived', isRtl ? 'مؤرشف' : 'Archived')}</option>
                </>
              ) : (
                <>
                  <option value="APPROVED">{t('courses.approved', 'Approved')}</option>
                  <option value="PENDING">{t('courses.pending', 'Pending')}</option>
                  <option value="REJECTED">{t('courses.rejected', 'Rejected')}</option>
                </>
              )}
            </select>
            <svg
              className={`absolute ${isRtl ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8b9ab0] pointer-events-none`}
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
              className="bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] overflow-hidden animate-pulse flex flex-col h-80"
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
          <h3 className="text-base font-bold text-red-800">
            {t('common.error')}
          </h3>
          <p className="text-sm text-red-600 max-w-md">
            {(error as Error)?.message || t('errors.unknown')}
          </p>
          <button
            onClick={() => refetch()}
            className="mt-2 flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#1a4a70] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {t('courses.retry', 'Retry')}
          </button>
        </div>
      )}

      {/* Courses Grid - Admin Courses */}
      {!isLoading && !isError && activeTab === 'admin' && filteredAdminCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAdminCourses.map((course) => (
            <CourseCard key={course.id} course={course}  />
          ))}
        </div>
      )}

      {/* Courses Grid - Teacher Courses */}
      {!isLoading && !isError && activeTab === 'teacher' && filteredTeacherCourses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeacherCourses.map((course) => (
            <TeacherCourseCard
              key={course.id}
              course={course}
              onViewDetails={(c) => navigate(`/courses/${c.id}`)}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && currentCount === 0 && (
        <div className="bg-white rounded-2xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-12 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4 text-[#8b9ab0]">
            {activeTab === 'admin' ? (
              <BookOpen className="w-7 h-7" />
            ) : (
              <GraduationCap className="w-7 h-7" />
            )}
          </div>
          <h3 className="text-base font-bold text-primary mb-1">
            {t('courses.noCoursesFound', 'No courses found')}
          </h3>
          <p className="text-sm text-[#8b9ab0] max-w-sm mb-4">
            {hasFilterActive
              ? t('courses.noCoursesMatchFilter', 'No courses matched your current filter criteria.')
              : t('courses.noCoursesAvailable', 'There are currently no courses available in this section.')}
          </p>
          {hasFilterActive ? (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedSubject('all');
                setSelectedStatus('all');
              }}
              className="text-xs font-semibold text-active hover:underline cursor-pointer"
            >
              {t('courses.clearFilters', 'Clear filters')}
            </button>
          ) : activeTab === 'admin' ? (
            <AddButton onClick={handleAddCourse}>{t('courses.addCourse')}</AddButton>
          ) : null}
        </div>
      )}

      {/* Pagination */}
      {!isLoading && !isError && pagination && (
        <Pagination
          pagination={pagination}
          page={page}
          setPage={setPage}
          itemName={t('courses.title')}
        />
      )}
    </div>
  );
}
