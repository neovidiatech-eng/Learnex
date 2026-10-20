export type RequestPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type RequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
export type RequestTab = 'STUDENT' | 'TEACHER' | 'WITHDRAWAL';
export type RequestType = 'BECOME_INSTRUCTOR' | string;

export interface Requester {
  id: string;
  fullName: string;
  email: string;
  profilePhoto: string | null;
}

export interface TeacherRequestDetails {
  bio?: string;
  cvUrl?: string | null;
  subject?: string;
  headline?: string;
  linkedinUrl?: string | null;
  experienceYears?: number;
  [key: string]: unknown;
}

export interface RequestItem<T = TeacherRequestDetails> {
  id: string;
  code: string;
  tab: RequestTab;
  type: RequestType;
  priority: RequestPriority;
  status: RequestStatus;
  requesterId: string;
  requesterRole: string;
  referenceId: string;
  referenceModel: string;
  details: T;
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
  requester: Requester;
}

export interface RequestPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface RequestsData<T = TeacherRequestDetails> {
  requests: RequestItem<T>[];
  pagination: RequestPagination;
}

export interface RequestsResponse<T = TeacherRequestDetails> {
  message: string;
  data: RequestsData<T>;
}

export interface RequestFilterParams {
  page?: number | string;
  limit?: number | string;
  search?: string;
  tab?: RequestTab | string;
  type?: RequestType | string;
  priority?: RequestPriority | string;
  status?: RequestStatus | string;
}

export interface RequestStats {
  total?: number;
  pending?: number;
  approved?: number;
  rejected?: number;
  totalRequests?: number;
  pendingRequests?: number;
  approvedRequests?: number;
  rejectedRequests?: number;
  pendingReviews?: number;
  pendingAmount?: number | string;
  totalAmount?: number | string;
  [key: string]: unknown;
}

export interface RequestStatsResponse {
  message?: string;
  data: RequestStats;
}
