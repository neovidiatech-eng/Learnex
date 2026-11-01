import api from "../../../lib/axios";
import type {
    SettingsResponse,
    UpdatePagePayload,
    UpdatePageResponse,
    UpdateAppInfoPayload,
    AppInfoResponse,
    CommissionPayload,
    CommissionResponse,
} from "../../../types/settings";

export const getSettings = async (
    page: number = 1,
    limit: number = 10,
    search: string = "",
    locale: string = "ar"
): Promise<SettingsResponse> => {
    const response = await api.get<SettingsResponse>(
        `/api/v1/admin/settings/pages?page=${page}&limit=${limit}&search=${search}&locale=${locale}`
    );
    return response.data;
};

export const getAppInfo = async (): Promise<AppInfoResponse> => {
    const response = await api.get<AppInfoResponse>("/api/v1/admin/settings/app-info");
    return response.data;
};

export const updatePageContent = async (
    slug: string,
    data: UpdatePagePayload
): Promise<UpdatePageResponse> => {
    const response = await api.patch<UpdatePageResponse>(
        `/api/v1/admin/settings/pages/${slug}`,
        data
    );
    return response.data;
};

export const updateAppInfo = async (
    data: UpdateAppInfoPayload
): Promise<AppInfoResponse> => {
    const formData = new FormData();
    if (data.appName) formData.append("appName", data.appName);
    if (data.appVersion) formData.append("appVersion", data.appVersion);
    if (data.aboutUs) formData.append("aboutUs", data.aboutUs);
    if (data.facebookUrl) formData.append("facebookUrl", data.facebookUrl);
    if (data.instaUrl) formData.append("instaUrl", data.instaUrl);
    if (data.websiteUrl) formData.append("websiteUrl", data.websiteUrl);
    if (data.copyright) formData.append("copyright", data.copyright);
    if (data.logo_url instanceof File) {
        formData.append("logo_url", data.logo_url);
    }

    const response = await api.patch<AppInfoResponse>(
        "/api/v1/admin/settings/app-info",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );
    return response.data;
};


export const getCommission = async () => {
    const response = await api.get<CommissionResponse>('/api/v1/admin/settings/commission');
    return response.data
}

export const updateCommission = async (data: CommissionPayload) => {
    const response = await api.patch<CommissionResponse>('/api/v1/admin/settings/commission', data)
    return response.data
}