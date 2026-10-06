import axios from "axios";
import { baseURL } from "../const";
import ErrorService from "../utils/ErrorService";
import i18n from "../i18n";

const api = axios.create({
    baseURL: baseURL,
    timeout: 300000,
    withCredentials: true,
});

api.interceptors.request.use(
    (config) => {
        const accessToken =
            localStorage.getItem("access_token") || sessionStorage.getItem("access_token");

        if (accessToken) {
            config.headers.set("Authorization", `Bearer ${accessToken}`);
        }

        const currentLang = i18n.language?.split('-')[0] || localStorage.getItem("i18nextLng")?.split('-')[0] || "en";
        config.headers.set("Accept-Language", currentLang);
        config.headers.set("lang", currentLang);
        config.headers.set("x-lang", currentLang);

        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

const isRemembered = () => !!localStorage.getItem("access_token") || !!localStorage.getItem("refresh_token");

const getRefreshToken = () =>
    localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token");

const saveTokens = (accessToken: string, refreshToken?: string) => {
    if (isRemembered()) {
        localStorage.setItem("access_token", accessToken);
        if (refreshToken) localStorage.setItem("refresh_token", refreshToken);
    } else {
        sessionStorage.setItem("access_token", accessToken);
        if (refreshToken) sessionStorage.setItem("refresh_token", refreshToken);
    }
};

const clearTokensAndRedirect = () => {
    localStorage.removeItem("access_token");
    sessionStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    sessionStorage.removeItem("refresh_token");
    window.location.href = "/login";
};

let isRefreshing = false;
let failedQueue: Array<{ resolve: (token: string) => void; reject: (err: unknown) => void }> = [];

const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token!);
        }
    });
    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const status = error.response?.status;
        const originalRequest = error.config;

        if (status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // Queue this request until refresh is done
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then((token) => {
                    originalRequest.headers["Authorization"] = `Bearer ${token}`;
                    return api(originalRequest);
                }).catch((err) => Promise.reject(err));
            }

            const currentRefreshToken = getRefreshToken();
            if (!currentRefreshToken) {
                clearTokensAndRedirect();
                return Promise.reject(error);
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const response = await axios.get(`${baseURL}/api/v1/admin/auth/refresh-token`, {
                    headers: {
                        Authorization: `Bearer ${currentRefreshToken}`,
                    },
                });

                const newAccessToken = response.data?.data?.credentials?.access_token
                    || response.data?.data?.access_token
                    || response.data?.access_token;

                const newRefreshToken = response.data?.data?.credentials?.refresh_token
                    || response.data?.data?.refresh_token
                    || response.data?.refresh_token;

                if (!newAccessToken) throw new Error("No access token in refresh response");

                saveTokens(newAccessToken, newRefreshToken);
                processQueue(null, newAccessToken);

                // Retry the original failed request with the new token
                originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                clearTokensAndRedirect();
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        // ── Other Error Handling ─────────────────────────────────────────────
        const config = error.config;
        console.error(`API Error [${config?.method?.toUpperCase()}] ${config?.url}:`, {
            status,
            data: error.response?.data,
        });

        if (status === 403) {
            ErrorService.error(i18n.t("unauthorizedRoleError") || "You do not have permission to perform this action.");
        } else if (status === 404) {
            const msg = ErrorService.parseErrorMessage(error);
            if (msg && msg !== "An unknown error occurred. Please try again." && error.response?.data) {
                ErrorService.error(msg);
            } else {
                ErrorService.error("The requested resource was not found.");
            }
        } else if (status >= 500) {
            ErrorService.error("A server error occurred. Please try again later.");
        } else if (status !== 401) {
            const msg = ErrorService.parseErrorMessage(error);
            if (msg && msg !== "An unknown error occurred. Please try again.") {
                ErrorService.error(msg);
            }
        }

        return Promise.reject(error);
    },
);

export default api;
