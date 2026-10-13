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

export interface CourseTranslationItem {
  locale: string;
  title: string;
}

export interface OfferCourse {
  id: string;
  thumbnail?: string | null;
  originalPrice?: string;
  salePrice?: string | null;
  translations?: CourseTranslationItem[];
  title?: string;
  name?: string;
  [key: string]: unknown;
}

export interface OfferStats {
  totalOffers: number;
  activeOffers: number;
  activeThisWeek: number;
  expiringSoon: number;
  expired: number;
  expiredOffers: number;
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
  teacherCourseId?: string | null;
  createdAt: string;
  updatedAt: string;
  course: OfferCourse | null;
  translations: OfferTranslation[];
  studentIds?: string[];
  teacherIds?: string[];
}

export interface Pagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface OffersData {
  stats?: OfferStats;
  totalOffers?: number;
  activeOffers?: number;
  expiringSoon?: number;
  expired?: number;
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
  status?: OfferStatus;
  courseId?: string | null;
  studentIds?: string[];
  teacherIds?: string[];
  teacherCourseId?: string | null;
  translations?: OfferTranslation[];
}

export interface UpdateOfferPayload extends Partial<CreateOfferPayload> {
  status?: OfferStatus;
}

export interface UpdateOfferStatusPayload {
  status: OfferStatus;
}
