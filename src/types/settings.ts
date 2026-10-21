export type Type = "TEACHER" | "GENERAL";

export interface SettingsTranslation {
    id: string;
    locale: string;
    content: string;
    title: string;
}

export interface Pagination {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
}

export interface Settings {
    id: string;
    slug: string;
    type: Type;
    updatedAt: string;
    translations?: SettingsTranslation[];
}

export interface SettingsResponse {
    mssage?: string;
    message?: string;
    data: {
        pages: Settings[];
        pagination: Pagination;
    };
}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 

export interface UpdatePagePayload {
    title: string;
    content: string;
    locale: string;
}

export interface UpdatePageResponse {
    message?: string;
    data?: Settings;
}

export interface UpdateAppInfoPayload {
    appName?: string;
    appVersion?: string;
    aboutUs?: string;
    facebookUrl?: string;
    instaUrl?: string;
    websiteUrl?: string;
    copyright?: string;
    logo_url?: File | string;
}
export interface AppInfoTranslation {
    id?: string;
    settingId?: string;
    locale: string;
    appName: string;
    aboutUs: string;
    copyright: string;
}

export interface AppInfoData {
    id?: string;
    appVersion?: string;
    logoUrl?: string;
    logo_url?: string;
    facebookUrl?: string;
    instaUrl?: string;
    websiteUrl?: string;
    createdAt?: string;
    updatedAt?: string;
    translations?: AppInfoTranslation[];
    appName?: string;
    aboutUs?: string;
    copyright?: string;
}

export interface AppInfoResponse {
    message?: string;
    data?: AppInfoData;
    id?: string;
    appVersion?: string;
    logoUrl?: string;
    logo_url?: string;
    facebookUrl?: string;
    instaUrl?: string;
    websiteUrl?: string;
    createdAt?: string;
    updatedAt?: string;
    translations?: AppInfoTranslation[];
    appName?: string;
    aboutUs?: string;
    copyright?: string;
}

export type GetAppInfoPayload = AppInfoResponse;