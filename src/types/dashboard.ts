export interface TotalStudentsStats {
  count: number;
  subTitle: string;
  growthPercent: number;
}

export interface TotalTeachersStats {
  count: number;
  pendingApprovalCount: number;
  thisMonthCount: number;
}

export interface ActiveCoursesStats {
  count: number;
  draftCount: number;
  thisMonthCount: number;
}

export interface MonthlyRevenueStats {
  amount: number;
  monthName: string;
  growthPercent: number;
}

export interface ActiveSessionsStats {
  count: number;
  subTitle: string;
  growthPercent: number;
}

export interface DashboardCards {
  totalStudents: TotalStudentsStats;
  totalTeachers: TotalTeachersStats;
  activeCourses: ActiveCoursesStats;
  monthlyRevenue: MonthlyRevenueStats;
  activeSessions: ActiveSessionsStats;
}

export interface YearlyOverviewItem {
  month: string;
  enrolledStudents: number;
  revenue: number;
}

export interface CourseCategoryOverview {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  enrollmentsCount: number;
  percentage: number;
}

export interface DashboardCharts {
  selectedYear: number;
  yearlyOverview: YearlyOverviewItem[];
  courseCategories: CourseCategoryOverview[];
}

export type DashboardNotificationType = "SYSTEM" | "COURSE_UPDATE" | "INFO" | string;
export type DashboardNotificationPriority = "HIGH" | "MEDIUM" | "LOW" | string;

export interface DashboardNotification {
  id: string;
  type: DashboardNotificationType;
  priority: DashboardNotificationPriority;
  link: string | null;
  isRead: boolean;
  title: string;
  message: string;
  createdAt: string;
}

export interface DashboardActivityActor {
  id: string;
  name: string;
  photo: string | null;
}

export interface DashboardActivityTarget {
  id: string;
  title: string;
}

export type DashboardActivityType = "SESSION" | "COURSE_PUBLISHED" | string;
export type DashboardActivityAction = "SCHEDULED" | "PUBLISHED" | string;

export interface DashboardActivity {
  id: string;
  type: DashboardActivityType;
  action: DashboardActivityAction;
  title: string;
  actor: DashboardActivityActor;
  target: DashboardActivityTarget;
  createdAt: string;
}

export interface DashboardData {
  cards: DashboardCards;
  charts: DashboardCharts;
  recentNotifications: DashboardNotification[];
  recentActivities: DashboardActivity[];
}

export interface GetDashboardStatsResponse {
  message: string;
  data: DashboardData;
}

// Convenient alias
export type DashboardResponse = GetDashboardStatsResponse;
