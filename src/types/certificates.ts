export type CourseType = "teacher_course" | "course";

export interface StudentUser {
    id: string;
    fullName: string;
    email: string;
    profilePhoto: string | null;
    phone: string;
}

export interface Student {
    id: string;
    userId: string;
    dateOfBirth: string;
    notes: string | null;
    planId: string | null;
    sessionCount: number;
    sessionLeft: number;
    sessionUsed: number;
    createdAt: string;
    updatedAt: string;
    user: StudentUser;
}

export interface TeacherUser {
    id: string;
    fullName: string;
    email: string;
    profilePhoto: string | null;
    phone: string;
}

export interface Teacher {
    user?: TeacherUser;
    id?: string;
    fullName?: string;
}

export interface Course {
    id: string;
    teacherId?: string;
    categoryId?: string;
    name?: string;
    title?: string;
    teacher?: Teacher;
    instructorId?: string;
}

export interface Certificates {
    id: string;
    studentId: string;
    courseType: CourseType;
    courseId: string;
    achivedAt: string;
    createdAt: string;
    student: Student;
    course?: Course;
}

export interface Pagination {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
}

export interface CertificatesResponse {
    message: string;
    data: {
        totalStudentsCertificates: number;
        totalCourses: number;
        totalCertificatesThisMonth: number;
        resultWithCourses: Certificates[];
        pagination: Pagination;
    };
}

export interface CertificateItem {
    id: string;
    studentName: string;
    studentEmail?: string;
    courseName: string;
    courseType?: string;
    achievedAt: string;
    instructorName?: string;
    grade?: string;
}
