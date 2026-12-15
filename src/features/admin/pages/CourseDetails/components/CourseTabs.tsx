import { useState } from 'react';
import {
  Check,
  Star,
  User,
  BookOpen,
  GraduationCap,
  Mail,
  Phone,
  Briefcase,
  HelpCircle,
  ExternalLink,
  Video,
  FileText,
  Clock,
} from 'lucide-react';
import { parseWhatYouWillLearn } from '../../../../../utils/courseUtils';
import type { Course, TeacherCourse } from '../../../../../types/course';
import { useTranslation } from 'react-i18next';

interface CourseTabsProps {
  course: Course | TeacherCourse;
  isTeacher?: boolean;
}

export default function CourseTabs({ course, isTeacher = false }: CourseTabsProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { key: 'Overview', label: t('courseDetails.tabOverview') },
    { key: 'Curriculum', label: t('courseDetails.tabCurriculum') },
    { key: 'Students', label: t('courseDetails.tabStudents') },
    { key: 'Reviews', label: t('courseDetails.tabReviews') },
  ];

  const teacherCourse = isTeacher ? (course as TeacherCourse) : null;
  const adminCourse = !isTeacher ? (course as Course) : null;

  // Overview: What You'll Learn
  const whatYouWillLearn = isTeacher
    ? (teacherCourse as any)?.whatYouWillLearn?.length
      ? parseWhatYouWillLearn((teacherCourse as any).whatYouWillLearn)
      : teacherCourse?.sections && teacherCourse.sections.length > 0
      ? [
          ...teacherCourse.sections.flatMap((s) => s.items.map((i) => i.description || i.title)),
          `Master all modules in ${teacherCourse.name}`,
        ].filter(Boolean).slice(0, 6)
      : [
          isRtl ? "إتقان أساسيات ومفاهيم المادة التعليمية" : "Master the fundamentals of the subject",
          isRtl ? "بناء مهارات عملية ومشاريع واقعية" : "Build practical real-world skills and projects",
          isRtl ? "تعلم أفضل الممارسات والمعايير الاحترافية" : "Learn industry-standard workflows and patterns",
          isRtl ? "الاستعداد الكامل للتطبيق العملي وسوق العمل" : "Prepare for real-world production and deployment",
        ]
    : parseWhatYouWillLearn(
        (adminCourse?.translations?.find((t) => t.locale === (isRtl ? "ar" : "en"))?.whatYouWillLearn || adminCourse?.translations?.[0]?.whatYouWillLearn) ?? (adminCourse as any)?.whatYouWillLearn
      );

  // Unified Curriculum Sections
  const curriculumSections = isTeacher
    ? (teacherCourse?.sections || []).map((s, idx) => ({
        id: s.id || String(idx),
        title: s.name,
        itemsCountText: `${s.items?.length || 0} ${t('courseDetails.lessons')} ${s.quiz ? `• 1 ${t('courseDetails.quiz')}` : ''}`,
        items: (s.items || []).map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          type: item.materialType,
          link: item.materialLink,
        })),
        quiz: s.quiz,
      }))
    : (adminCourse?.sections || []).map((s, idx) => {
        const matchingSecTrans = s.translations?.find((t: any) => t.locale === (isRtl ? "ar" : "en")) || s.translations?.[0];
        const title = (s as any).title || matchingSecTrans?.title || `${isRtl ? 'القسم' : 'Section'} ${idx + 1}`;
        const lessons = s.lessons || [];
        return {
          id: s.id || String(idx),
          title,
          itemsCountText: `${lessons.length} ${t('courseDetails.lessons')}`,
          items: lessons.map((l: any, i: number) => ({
            id: l.id || String(i),
            title: l.title || l.translations?.find((t: any) => t.locale === (isRtl ? "ar" : "en"))?.title || l.translations?.[0]?.title || `${isRtl ? 'الدرس' : 'Lesson'} ${i + 1}`,
            description: null,
            type: null,
            link: null,
          })),
          quiz: null,
        };
      });

  // Teacher details
  const teacher = teacherCourse?.teacher;
  const teacherUser = teacher?.user;
  const teacherName = teacherUser?.fullName || t('courseDetails.instructor');
  const teacherHeadline = teacher?.headline || teacher?.subject || t('courseDetails.instructor');
  const totalReviews = teacherCourse?.reviews?.length ?? teacherCourse?.stats?.totalReviews ?? teacher?.reviewsCount ?? 0;
  const avgRatingNum = Number(teacherCourse?.stats?.avgRating ?? teacherCourse?.avgRating ?? teacher?.avgRating ?? 4.7).toFixed(1);

  return (
    <div className="flex flex-col gap-6 mt-4">
      {/* Tab Navigation */}
      <div className="flex items-center gap-8 border-b border-[#163f5f]/10 px-2 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 text-[14px] transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.key
                ? 'font-bold text-primary border-b-2 border-primary'
                : 'font-medium text-[#8b9ab0] hover:text-primary border-b-2 border-transparent'
            }`}
          >
            {tab.label}
            {tab.key === 'Reviews' && isTeacher && totalReviews > 0 && (
              <span className="ms-2 px-1.5 py-0.5 text-[11px] rounded-full bg-amber-100 text-amber-700 font-bold">
                {totalReviews}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="w-full">
        {/* OVERVIEW TAB */}
        {activeTab === 'Overview' && (
          <div className="flex flex-col gap-6 animate-in fade-in duration-300">
            {/* What You'll Learn Card */}
            <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6 min-h-62.5">
              <h3 className="text-[18px] font-bold text-[#163f5f] mb-5">{t('courseDetails.whatYouWillLearn')}</h3>
              {whatYouWillLearn.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {whatYouWillLearn.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 w-5 h-5 rounded-full bg-[#e2f5ed] text-[#1aa06d] flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </div>
                      <span className="text-[14px] text-[#4a6680] leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[14px] text-[#8b9ab0] italic">
                  {t('courseDetails.noCurriculum')}
                </p>
              )}
            </div>

            {/* Instructor Details Card (For Teacher Course) */}
            {isTeacher && teacher && (
              <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div className="flex items-center gap-2 text-[#163f5f]">
                    <GraduationCap className="w-5 h-5 text-[#163f5f]" />
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#163f5f]">
                      {t('courseDetails.aboutInstructor')}
                    </span>
                  </div>

                  {teacher.isAvailable && (
                    <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2.5 py-1 rounded-full text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      {isRtl ? 'متاح لجلسات فردية خاصة' : 'Available for 1-on-1 Sessions'}
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between flex-wrap gap-4 mb-4 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#163f5f] text-white flex items-center justify-center text-sm font-bold shadow-xs">
                      {teacherName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-[16px] font-bold text-[#1a1a2e]">{teacherName}</h4>
                      <p className="text-[12px] text-[#8b9ab0] font-medium">{teacherHeadline}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full text-amber-700 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                    <span>{avgRatingNum} ({totalReviews} {t('courseDetails.tabReviews')})</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-[#4a6680] mb-3 min-w-0">
                  {teacherUser?.email && (
                    <div className="flex items-center gap-2 bg-[#f4f7fa] p-2.5 rounded-xl border border-[#163f5f]/5 min-w-0">
                      <Mail className="w-4 h-4 text-[#8b9ab0] shrink-0" />
                      <span className="truncate min-w-0" title={teacherUser.email}>{teacherUser.email}</span>
                    </div>
                  )}
                  {teacherUser?.phone && /^\+?[\d\s()-]{6,20}$/.test(teacherUser.phone.trim()) && (
                    <div className="flex items-center gap-2 bg-[#f4f7fa] p-2.5 rounded-xl border border-[#163f5f]/5 min-w-0">
                      <Phone className="w-4 h-4 text-[#8b9ab0] shrink-0" />
                      <span className="truncate min-w-0">{teacherUser.phone}</span>
                    </div>
                  )}
                  {teacher.experienceYears && (
                    <div className="flex items-center gap-2 bg-[#f4f7fa] p-2.5 rounded-xl border border-[#163f5f]/5">
                      <Briefcase className="w-4 h-4 text-[#8b9ab0] shrink-0" />
                      <span>{t('courseDetails.years', { count: teacher.experienceYears })} {t('courseDetails.experience')}</span>
                    </div>
                  )}
                  {teacher.totalCoursesCount !== undefined && (
                    <div className="flex items-center gap-2 bg-[#f4f7fa] p-2.5 rounded-xl border border-[#163f5f]/5">
                      <BookOpen className="w-4 h-4 text-[#8b9ab0] shrink-0" />
                      <span>{teacher.totalCoursesCount} {t('navigation.courses')}</span>
                    </div>
                  )}
                </div>

                {teacher.bio && (
                  <div className="bg-[#f4f7fa]/60 p-3.5 rounded-xl border border-[#163f5f]/5">
                    <p className="text-xs text-[#4a6680] leading-relaxed italic">
                      "{teacher.bio}"
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* CURRICULUM TAB */}
        {activeTab === 'Curriculum' && (
          <div className="flex flex-col gap-4 animate-in fade-in duration-300">
            {curriculumSections.length > 0 ? (
              curriculumSections.map((section, index) => (
                <div
                  key={section.id || index}
                  className="bg-white rounded-2xl border border-[#163f5f]/10 p-5 shadow-[0_4px_20px_rgba(22,63,95,0.02)]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-[13px] font-bold">
                        {index + 1}
                      </div>
                      <h4 className="text-[#1a1a2e] font-bold text-[15px]">{section.title}</h4>
                    </div>
                    <span className="text-[#8b9ab0] text-[13px] font-medium">
                      {section.itemsCountText}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 ms-3 ps-6 border-s border-gray-100">
                    {section.items.length > 0 ? (
                      section.items.map((item, i) => (
                        <div
                          key={item.id || i}
                          className="flex items-start justify-between py-2 group hover:bg-[#f4f7fa]/50 px-2 rounded-lg transition-colors gap-3"
                        >
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <div className="w-4 h-4 rounded-full border-2 border-[#e2e8f0] flex items-center justify-center shrink-0 mt-1">
                              <div className="w-1.5 h-1.5 bg-[#cbd5e1] rounded-full"></div>
                            </div>
                            <div className="flex flex-col flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                {item.type && (
                                  <span
                                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded flex items-center gap-1 ${
                                      item.type === 'VIDEO'
                                        ? 'bg-blue-50 text-blue-600 border border-blue-100'
                                        : 'bg-red-50 text-red-600 border border-red-100'
                                    }`}
                                  >
                                    {item.type === 'VIDEO' ? <Video className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                                    {item.type === 'VIDEO' ? (isRtl ? 'فيديو' : 'VIDEO') : (isRtl ? 'مستند' : 'FILE')}
                                  </span>
                                )}
                                <span className="text-[14px] text-[#1a1a2e] font-semibold">
                                  {item.title}
                                </span>
                              </div>
                              {item.description && (
                                <p className="text-[12px] text-[#8b9ab0] mt-1 ps-0.5 leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </div>

                          {item.link && (
                            <a
                              href={item.link.startsWith('http') ? item.link : `/${item.link}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-[#163f5f] hover:underline flex items-center gap-1 font-semibold shrink-0 bg-[#f4f7fa] hover:bg-[#e8edf2] px-2.5 py-1 rounded-md transition-colors mt-0.5"
                            >
                              <span>{t('common.view')}</span>
                              <ExternalLink className="w-3 h-3 rtl:rotate-180" />
                            </a>
                          )}
                        </div>
                      ))
                    ) : (
                      <span className="text-xs text-[#8b9ab0] italic">
                        {t('courseDetails.noCurriculum')}
                      </span>
                    )}

                    {/* Section Quiz */}
                    {section.quiz && (
                      <div className="mt-3 bg-[#f8f7ff] border border-purple-200/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                            <HelpCircle className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[14px] font-bold text-[#163f5f]">
                              {section.quiz.title}
                            </p>
                            {section.quiz.description && (
                              <p className="text-[12px] text-[#8b9ab0] mt-0.5">
                                {section.quiz.description}
                              </p>
                            )}
                            <div className="flex items-center gap-3 text-[11px] text-[#6b7280] mt-1.5 font-medium">
                              {section.quiz.duration && (
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-purple-600" />
                                  {section.quiz.duration} {isRtl ? 'دقيقة' : 'mins'}
                                </span>
                              )}
                              {section.quiz.passingScore && (
                                <span>🎯 {isRtl ? 'درجة النجاح:' : 'Passing score:'} {section.quiz.passingScore}%</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold bg-purple-100 text-purple-700 px-3 py-1 rounded-full self-start sm:self-center">
                          {t('courseDetails.quiz')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-8 flex flex-col items-center justify-center text-center">
                <BookOpen className="w-8 h-8 text-[#8b9ab0] mb-2" />
                <p className="text-[#8b9ab0] text-[14px] font-medium">
                  {t('courseDetails.noCurriculum')}
                </p>
              </div>
            )}
          </div>
        )}

        {/* STUDENTS TAB */}
        {activeTab === 'Students' && (
          <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-8 min-h-50 flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="w-14 h-14 rounded-2xl bg-gray-100 text-[#8b9ab0] flex items-center justify-center mb-3">
              <User className="w-7 h-7" />
            </div>
            <p className="text-[#1a1a2e] text-[15px] font-semibold mb-1">
              {isTeacher
                ? `${teacherCourse?.stats?.totalStudents ?? teacherCourse?.enrollments?.length ?? 0} ${t('courseDetails.tabStudents')}`
                : t('courseDetails.noStudents')}
            </p>
            <p className="text-[#8b9ab0] text-xs">
              {t('courseDetails.noStudents')}
            </p>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === 'Reviews' && (
          <div className="flex flex-col gap-5 animate-in fade-in duration-300">
            {/* Summary Rating Card */}
            <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                  <Star className="w-7 h-7 fill-current" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[26px] font-extrabold text-[#1a1a2e]">
                      {avgRatingNum}
                    </span>
                    <span className="text-[#8b9ab0] text-sm font-semibold">/ 5.0</span>
                  </div>
                  <p className="text-xs text-[#8b9ab0] mt-0.5 font-medium">
                    {isRtl ? `بناءً على ${totalReviews} تقييمات موثقة للطلاب` : `Based on ${totalReviews} verified student reviews`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(Number(avgRatingNum))
                        ? 'fill-current text-amber-400'
                        : 'text-gray-200 fill-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Reviews List */}
            {isTeacher && teacherCourse?.reviews && teacherCourse.reviews.length > 0 ? (
              <div className="flex flex-col gap-3">
                {teacherCourse.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.02)] p-5 hover:border-[#163f5f]/20 transition-all"
                  >
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#163f5f] text-white flex items-center justify-center text-xs font-bold shadow-xs">
                          {rev.student?.fullName?.slice(0, 2).toUpperCase() || 'ST'}
                        </div>
                        <div>
                          <h5 className="text-[14px] font-bold text-[#1a1a2e]">
                            {rev.student?.fullName || (isRtl ? 'طالب' : 'Student')}
                          </h5>
                          <span className="text-[11px] text-[#8b9ab0]">
                            {new Date(rev.createdAt).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-3.5 h-3.5 ${
                              idx < rev.rating
                                ? 'fill-current text-amber-400'
                                : 'text-gray-200 fill-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-[13px] text-[#4a6680] leading-relaxed ps-13">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#163f5f]/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)] p-8 text-center text-[#8b9ab0] text-sm">
                {t('courseDetails.noReviews')}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
