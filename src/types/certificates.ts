


export interface User {
    id: string;
    fullName: string;
    email: string;
    profilePhoto: string;
    phone: string;

}
export interface Student {
    id: string;
    userId: string;
    dateOfBirth: string;
    notes: string;
    planId: string;
    sessionCount: number;
    sessionLeft: number;
    sessionUsed: number;
    createdAt: string;
    updatedAt: string;
    user: User


}
export interface Certificates {
    id: string;
    studentId: string;
    courseId: string;
    achivedAt: string;
    createdAt: string;
    student: Student;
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
        items: Certificates[]
        pagination: Pagination
    }
}