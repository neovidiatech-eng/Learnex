export interface RoleTranslation {
  name: string;
}

export interface Role {
  id: string;
  roleTranslations: RoleTranslation[];
}

export interface CourseTranslation {
  id: string;
  courseId: string;
  locale: string;
  title: string;
  whatYouWillLearn: string[];
  requirements: string[];
  description: string;
}

export interface Course {
  id: string;
  translations: CourseTranslation[];
}

export interface CourseEnrollment {
  id: string;
  status: string;
  progressPercent: string;
  paidAmount: string;
  course: Course;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string | null;
  status: string;
  profilePhoto: string | null;
  role: Role;
  courseEnrollments: CourseEnrollment[];
}

export interface Student {
  id: string;
  dateOfBirth: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  user: User;
}

export interface Pagination {
  page: number|string;
  limit: number|string;
  totalItems: number|string;
  totalPages: number|string;
  hasNextPage: boolean;
}

export interface GetStudentsResponse {
  message: string;
  data: {
    students: Student[];
    pagination: Pagination;
  };
}

export interface CreateStudentPayload {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  country: string;
  dateOfBirth: string;
  status: "ACTIVE" | "PENDING_VERIFICATION" | "PENDING_REVIEW"|"SUSPENDED"|"BLOCKED";
  notes: string;
  courseIds: string[];
}
