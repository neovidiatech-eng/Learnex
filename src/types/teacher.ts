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
  name:string;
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
  experienceYears: number;
  bio: string;
  linkedinUrl: string | null;
  cvUrl: string | null;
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
