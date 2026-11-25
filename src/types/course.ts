export type CourseLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'ALL_LEVELS';
export type CourseStatus = 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
export type EnrollmentType = 'FREE' | 'PAID' | 'SUBSCRIPTION';
export type LessonType = 'VIDEO' | 'TEXT' | 'QUIZ' | 'ASSIGNMENT';

export interface CourseTranslation {
    id: string;
    courseId: string;
    locale: string;
    title: string;
    whatYouWillLearn: string[];
    requirements: string[];
    description: string;
}

export interface CategoryTranslation {
    id: string;
    categoryId: string;
    locale: string;
    name: string;
    description: string;
}

export interface Category {
    id: string;
    slug: string;
    translations: CategoryTranslation[];
}

export interface Instructor {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
    profilePhoto: string | null;
}

export interface LessonTranslation {
    id: string;
    lessonId: string;
    locale: string;
    title: string;
    description: string;
}

export interface Lesson {
    id: string;
    durationMinutes: number;
    type: LessonType | string;
    contentUrl: string | null;
    isFreePreview: boolean;
    order: number;
    sectionId: string;
    createdAt: string;
    updatedAt: string;
    translations: LessonTranslation[];
}

export interface SectionTranslation {
    id: string;
    sectionId: string;
    locale: string;
    title: string;
}

export interface Section {
    id: string;
    order: number;
    courseId: string;
    createdAt: string;
    updatedAt: string;
    translations: SectionTranslation[];
    lessons: Lesson[];
}

export interface CourseCount {
    sections: number;
    enrollments: number;
    reviews: number;
}


export interface Course {
    id: string;
    thumbnail: string | null;
    previewVideoUrl: string | null;
    level: CourseLevel | string;
    status: CourseStatus | string;
    enrollmentType: EnrollmentType | string;
    language: string;
    originalPrice: string;
    salePrice: string | null;
    currency: string;
    durationHours: number;
    totalLessonsCount: number;
    totalStudentsCount: number;
    totalRevenue: string;
    avgRating: string;
    reviewsCount: number;
    completionRate: string;
    tags: string[];
    hasCertificate: boolean;
    scheduledAt: string | null;
    categoryId: string; 
    instructorId: string;
    createdAt: string;
    updatedAt: string;
    type?: string;
    translations: CourseTranslation[];
    category: Category;
    instructor: Instructor;
    sections: Section[];
    _count?: CourseCount;
}

export interface Pagination {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
}

export interface CoursesResponse {
    message: string;
    type:string;
    data: {
        courses: Course[];
        pagination: Pagination;
    };
}

export interface CourseRequest {
    id: string;
    code: string;
    tab: string;
    type: string;
    priority: string;
    status: string;
    requesterId: string;
    requesterRole: string;
    referenceId: string;
    referenceModel: string;
    details?: {
        price?: string;
        courseName?: string;
        totalHours?: number;
    };
    rejectionReason: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface CourseDetailsResponse {
    message: string;
    data: {
        course: Course;
        request?: CourseRequest | null;
    };
    requestId?: string;
}


export interface CourseTranslationPayload {
    id?: string;
    locale: "ar" | "en" | "fr";
    title: string;
    description: string;
    whatYouWillLearn?: string[];
    requirements?: string[];
}

export interface CreateCoursePayload {
    categoryId: string;
    instructorId?: string;
    level: CourseLevel;
    status: CourseStatus;
    enrollmentType: EnrollmentType;
    language: string;
    originalPrice: number;
    salePrice: number | null;
    currency: string;
    durationHours: number;
    totalLessonsCount: number;
    tags: string[];
    hasCertificate: boolean;
    scheduledAt?: string | null;
    thumbnail?: File;
    previewVideo?: File;
    translations: CourseTranslationPayload[];
}

export interface TeacherCourseItem {
    id: string;
    sectionId: string;
    title: string;
    description?: string | null;
    materialType: 'VIDEO' | 'PDF' | string;
    materialLink: string;
    order: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface TeacherCourseQuiz {
    id: string;
    sectionId: string;
    title: string;
    description?: string | null;
    duration?: number;
    passingScore?: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface TeacherCourseSection {
    id: string;
    courseId: string;
    name: string;
    order: number;
    createdAt?: string;
    updatedAt?: string;
    items: TeacherCourseItem[];
    quiz: TeacherCourseQuiz | null;
}

export interface TeacherCourseUser {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
    profilePhoto?: string | null;
}

export interface TeacherCourseTeacher {
    id: string;
    userId: string;
    experienceYears?: number;
    cvUrl?: string | null;
    introVideoUrl?: string | null;
    referralCode?: string | null;
    subject?: string;
    headline?: string;
    bio?: string;
    linkedinUrl?: string | null;
    isAvailable?: boolean;
    sessionPrice50Min?: string;
    currency?: string;
    avgRating?: string;
    totalStudentsCount?: number;
    reviewsCount?: number;
    totalCoursesCount?: number;
    rejectionReason?: string | null;
    createdAt?: string;
    updatedAt?: string;
    user?: TeacherCourseUser;
}

export interface TeacherCourseReview {
    id: string;
    rating: number;
    comment: string;
    createdAt: string;
    student: {
        id: string;
        fullName: string;
        profilePhoto?: string | null;
    };
}

export interface TeacherCourseStats {
    totalStudents?: number;
    totalLessons?: number;
    totalSections?: number;
    totalReviews?: number;
    totalRevenue?: number;
    avgRating?: number;
    completionRate?: number;
    sections?: number;
    lessons?: number;
    enrollments?: number;
    reviews?: number;
}

export interface TeacherCourse {
    id: string;
    teacherId: string;
    wallPaper: string | null;
    name: string;
    description: string;
    price: string;
    totalHours: number;
    status: 'APPROVED' | 'PENDING' | 'REJECTED' | string;
    rejectionReason: string | null;
    createdAt: string;
    updatedAt: string;
    teacher: TeacherCourseTeacher;
    sections: TeacherCourseSection[];
    type?: string;
    enrollments?: any[];
    reviews?: TeacherCourseReview[];
    reviewsCount?: number;
    avgRating?: number | string;
    stats?: TeacherCourseStats;
}

export interface TeacherCoursesResponse {
    message: string;
    data: {
        type?: string;
        courses: TeacherCourse[];
        pagination: Pagination;
    };
}

export interface GetTeacherCoursesParams {
    page?: number;
    limit?: number;
    search?: string;
    teacherId?: string;
    status?: string;
    sort?: string;
}

export interface GetAdminCoursesParams {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: string;
    instructorId?: string;
    level?: string;
    status?: string;
    enrollmentType?: string;
    sort?: string;
}