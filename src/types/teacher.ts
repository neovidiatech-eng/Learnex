export interface CourseTranslation {
  id: string;
  courseId: string;
  locale: string;
  title: string;
  whatYouWillLearn: string[];
  requirements: string[];
  description: string;
}

export interface TeacherCourse {
  id: string;
  name: string;
  status?: string;
  totalStudentsCount: number;
  avgRating: string;
  translations: CourseTranslation[];
}

export interface TeacherUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  status: string;
  profilePhoto: string | null;
  courses: TeacherCourse[];
}

export interface Teacher {
  id: string;
  subject: string;
  headline?: string | null;
  experienceYears: number;
  bio: string;
  linkedinUrl: string | null;
  cvUrl: string | null;
  introVideoUrl?: string | null;
  coverPhoto?: string | null;
  sessionPrice50Min?: number | string | null;
  currency?: string | null;
  profileReviewStatus?: string | null;
  profileRejectionReason?: string | null;
  pendingFullName?: string | null;
  pendingSubject?: string | null;
  pendingHeadline?: string | null;
  pendingExperienceYears?: number | null;
  pendingSessionPrice50Min?: number | string | null;
  pendingBio?: string | null;
  pendingCvUrl?: string | null;
  pendingIntroVideoUrl?: string | null;
  pendingProfilePhoto?: string | null;
  pendingCoverPhoto?: string | null;
  createdAt: string;
  totalStudentsCount:number;
  totalCoursesCount:number;
  courses:TeacherCourse[]
  user: TeacherUser;
}

export interface TeacherPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface TeacherListResponse {
  message: string;
  data: {
    teachers: Teacher[];
    pagination: TeacherPagination;
  };
}

export interface CreateTeacher {
  fullName: string;
  email: string;
  password?: string;
  phone: string;
  subject: string;
  experienceYears: number;
  status: string;
  bio?: string;
  linkedinUrl?: string;
  country: string;
}
