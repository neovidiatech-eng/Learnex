export interface Card {
    title: string;
    value: number;
    changePercent: number;
    isPositive: boolean;
    trendText: string;
    subtitle: string;
}

export interface RevenueBreakdown {
    id: string;
    title: string;
    revenue: number;
    percentage: number;
    studentsCount: number;
}

export interface RevenueTrend {
    month: string;
    monthName: string;
    revenue: number;
    studentsCount: number;
}

export interface Student {
    name: string;
    email: string;
}

export interface Course {
    title: string;
}

export interface RecentTransaction {
    id: string;
    transactionNumber: string;
    student: Student;
    course: Course;
    amount: number;
    date: string;
    paymentMethod: string;
    status: string;
    statusLabel: string;
}

export interface FinanceOverViewResponse {
    status: string;
    data: {
        year: number;
        cards: {
            totalRevenue: Card; 
            thisMonth: Card;
            pending: Card;
            refunds: Card;
        }
        revenueBreakdown:RevenueBreakdown[]
        revenueTrend:RevenueTrend[]
        recentTransactions:RecentTransaction[]
    }
}