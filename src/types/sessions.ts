export interface Student {
    id: string;
    fullName: string;
    profilePhoto: string;
    email?: string;
    phone?: string;
}
export interface Teacher {
    id: string;
    fullName: string;
    profilePhoto: string;
    email?: string;
    phone?: string;
}


export interface Session {
    id: string;
    title: string;
    status: string;
    startAt: string;
    endAt: string;
    createdAt: string;
    actualStartAt?: string;
    actualEndAt?: string;
    teacher: Teacher;
    student: Student;

}
export interface Pagination {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: number;
}

export interface SessionsResponse {
    message: string;
    data: Session[];
    pagination: Pagination

}