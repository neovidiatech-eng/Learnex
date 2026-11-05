export type Status = "ALL" | "COMPLETED" | "FAILED" | "PENDING" | "REFUNDED"
export type Type = "TEACHER_COURSE" | "COURSE"
import type { CommissionType } from "./settings"


export interface Student {
    id: string;
    name: string;
    email: string;
    profilePhoto: string;
}

export interface Course {
    title: string;
    id: string;
}

export interface Reason {
    action: string;
    courseId: string;
    itemType: Type;
    provider: string;
    confirmedAt: string;
    courseTitle: string;
    totalAmount: number;
    teacherUserId: string;
    commissionType: CommissionType;
    commisiionValue: number;
    teacherEarnings: number;
    platformCommission: number;
}

export interface Transactions {
    id: string;
    transactionNumber: string;
    refrenceCode: string;
    student: Student;
    course: Course;
    amount: number;
    currency: string;
    date: string;
    createdAt: string;
    paymentMethod: string;
    status: Status;
    statusLabel: string;
    badgeColor: string;
    reason:Reason;
}

export interface Pagination {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
}
export interface TransactionResponse {

    message: string;
    data: {
        transactions: Transactions[]
        pagination: Pagination
    }
}

export interface TransactionResponseById {
    message: string;
    data: {
        transactions: Transactions[]
    }

}