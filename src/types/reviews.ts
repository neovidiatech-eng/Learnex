export type ReviewType = "COURSE" | "TEACHER";

export interface ReviewStudent {
  id: string;
  fullName: string;
  email: string;
  profilePhoto: string | null;
}

export interface ReviewCourseTranslation {
  id: string;
  courseId: string;
  locale: string;
  title: string;
  whatYouWillLearn?: string[];
  requirements?: string[];
  description?: string;
}

export interface ReviewCourse {
  id: string;
  translations?: ReviewCourseTranslation[];
}

export interface ReviewTeacherUser {
  id: string;
  fullName: string;
  profilePhoto?: string | null;
}

export interface ReviewTeacher {
  id: string;
  fullName?: string;
  user?: ReviewTeacherUser;
}

export interface ApiReviewItem {
  id: string;
  rating: number;
  comment: string;
  isHidden: boolean;
  studentId: string;
  courseId?: string;
  teacherId?: string;
  createdAt: string;
  updatedAt: string;
  student?: ReviewStudent;
  course?: ReviewCourse;
  teacher?: ReviewTeacher;
}

export interface ReviewsPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface ReviewsResponse {
  message: string;
  data: {
    items: ApiReviewItem[];
    pagination: ReviewsPagination;
  };
}