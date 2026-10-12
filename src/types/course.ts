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
    data: {
        courses: Course[];
        pagination: Pagination;
    };
}

export interface CourseDetailsResponse {
    message: string;
    data: {
        course: Course;
    };
}


export interface CourseTranslationPayload {
    locale: "ar" | "en" | "fr";
    title: string;
    description: string;
    whatYouWillLearn?: string[];
    requirements?: string[];
}

export interface CreateCoursePayload {
    categoryId: string;
    instructorId: string;
    level: CourseLevel;
    status: string;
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