export type OfferType = 'PERCENTAGE' | 'FIXED' | string;
export type OfferStatus = 'ACTIVE' | 'INACTIVE' | 'SCHEDULED' | 'EXPIRED' | string;

export interface OfferTranslation {
  id?: string;
  offerId?: string;
  locale?: string;
  name?: string;
  offerDesc?: string;
  [key: string]: unknown;
}

export interface OfferCourse {
  id: string;
  title?: string;
  name?: string;
  [key: string]: unknown;
}

export interface Offer {
  id: string;
  target: string;
  offerType: OfferType;
  discount: string;
  startDate: string;
  endDate: string;
  status: OfferStatus;
  courseId: string | null;
  teacherCourseId: string | null;
  createdAt: string;
  updatedAt: string;
  course: OfferCourse | null;
  translations: OfferTranslation[];
}

export interface Pagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface OffersData {
  offers: Offer[];
  pagination: Pagination;
}

export interface GetOffersResponse {
  message: string;
  data: OffersData;
}

export interface GetOfferByIdResponse {
  message: string;
  data: { offer: Offer };
}

export type OffersResponse = GetOffersResponse;

export interface CreateOfferPayload {
  target: string;
  offerType: OfferType;
  discount: string | number;
  startDate: string;
  endDate: string;
  courseId?: string | null;
  teacherCourseId?: string | null;
  translations?: OfferTranslation[];
}

export interface UpdateOfferPayload extends Partial<CreateOfferPayload> {
  status?: OfferStatus;
}

export interface UpdateOfferStatusPayload {
  status: OfferStatus;
}
