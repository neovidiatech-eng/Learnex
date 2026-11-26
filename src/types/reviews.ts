export type ReviewType = "COURSE" | "TEACHER_COURSE" | "TEACHER" | "SESSION";

// ── Shared ─────────────────────────────────────────────────────────────────

export interface ReviewStudent {
  id: string;
  fullName: string;
  email: string;
  profilePhoto: string | null;
}

export interface ReviewsPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

// ── Platform Course Reviews (courseReviews) ─────────────────────────────────

export interface ReviewCourseTranslation {
  locale: string;
  title: string;
}

export interface PlatformReviewCourse {
  id: string;
  thumbnail?: string | null;
  translations?: ReviewCourseTranslation[];
}

export interface PlatformCourseReview {
  id: string;
  rating: number;
  comment: string;
  isHidden: boolean;
  studentId: string;
  courseId: string;
  courseModel?: string;
  createdAt: string;
  updatedAt: string;
  student: ReviewStudent;
  course: PlatformReviewCourse;
}

// ── Teacher Course Reviews (teacherCourseReviews) ──────────────────────────

export interface TeacherCourseTeacherUser {
  id: string;
  fullName: string;
  email: string;
  profilePhoto: string | null;
}

export interface TeacherCourseTeacher {
  id: string;
  subject?: string;
  user: TeacherCourseTeacherUser;
}

export interface TeacherReviewCourse {
  id: string;
  name: string;
  wallPaper?: string | null;
  teacher?: TeacherCourseTeacher;
}

export interface TeacherCourseReview {
  id: string;
  rating: number;
  comment: string;
  isHidden: boolean;
  studentId: string;
  courseId: string;
  createdAt: string;
  updatedAt: string;
  student: ReviewStudent;
  course: TeacherReviewCourse;
}

// ── Teacher (Session) Reviews (teacherReviews) ─────────────────────────────

export interface ReviewTeacherUser {
  id: string;
  fullName: string;
  email?: string;
  profilePhoto?: string | null;
}

export interface ReviewTeacher {
  id: string;
  subject?: string;
  user?: ReviewTeacherUser;
  /** sometimes fullName is flattened directly */
  fullName?: string;
}

export interface TeacherReview {
  id: string;
  rating: number;
  comment: string;
  isHidden: boolean;
  studentId: string;
  teacherId: string;
  createdAt: string;
  updatedAt: string;
  student: ReviewStudent;
  teacher: ReviewTeacher;
}

// ── Session Reviews (sessionReviews) ───────────────────────────────────────

export interface SessionReview {
  id: string;
  rating: number;
  comment: string;
  isHidden: boolean;
  studentId: string;
  teacherId?: string;
  bookingId?: string;
  createdAt: string;
  updatedAt: string;
  student: ReviewStudent;
  teacher?: ReviewTeacher;
}

// ── Union type used throughout the UI ──────────────────────────────────────

/** Single row that can represent any review type */
export type ApiReviewItem =
  | PlatformCourseReview
  | TeacherCourseReview
  | TeacherReview
  | SessionReview;

// ── API Response ────────────────────────────────────────────────────────────

export interface PaginatedList<T> {
  items: T[];
  pagination: ReviewsPagination;
}

export interface ReviewsResponse {
  message: string;
  data: {
    courseReviews?: PaginatedList<PlatformCourseReview>;
    teacherCourseReviews?: PaginatedList<TeacherCourseReview>;
    teacherReviews?: PaginatedList<TeacherReview>;
    sessionReviews?: PaginatedList<SessionReview>;
    courses?: PaginatedList<any>;
    sessions?: PaginatedList<any>;
  };
  requestId?: string;
}
