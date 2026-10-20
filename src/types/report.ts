export interface ReportTotalStudentsStats {
  count: number;
  subTitle: string;
  growthPercent: number;
}

export interface ReportTotalTeachersStats {
  count: number;
  pendingApprovalCount: number;
  thisMonthCount: number;
}

export interface ReportActiveCoursesStats {
  count: number;
  draftCount: number;
  thisMonthCount: number;
}

export interface ReportMonthlyRevenueStats {
  amount: number;
  monthName: string;
  growthPercent: number;
}

export interface ReportActiveSessionsStats {
  count: number;
  subTitle: string;
  growthPercent: number;
}

export interface ReportCards {
  totalStudents: ReportTotalStudentsStats;
  totalTeachers: ReportTotalTeachersStats;
  activeCourses: ReportActiveCoursesStats;
  monthlyRevenue: ReportMonthlyRevenueStats;
  activeSessions: ReportActiveSessionsStats;
}

export interface StudentGrowthItem {
  month: string;
  total: number;
}

export interface ReportCourseCategory {
  id: string;
  slug: string;
  name: string;
}

export interface ReportCourseInstructor {
  id: string;
  fullName: string;
  profilePhoto: string | null;
}

export interface TopReportCourse {
  id: string;
  title: string;
  category: ReportCourseCategory;
  instructor: ReportCourseInstructor;
  avgRating: number;
  students: number;
  revenue: number;
  progress: number;
}

export interface ReportData {
  cards: ReportCards;
  studentsGrowth: StudentGrowthItem[];
  topCourses: TopReportCourse[];
}

export interface GetReportsResponse {
  message: string;
  data: ReportData;
}

// Convenient aliases
export type ReportResponse = GetReportsResponse;
export type TopCourse = TopReportCourse;
export type StudentsGrowth = StudentGrowthItem[];
