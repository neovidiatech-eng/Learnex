import axios from "axios";
import { baseURL } from "../const";
import ErrorService from "../utils/ErrorService";
import i18n from "../i18n";

const api = axios.create({
    baseURL: baseURL,
    timeout: 300000,
    withCredentials: true,
});

export const extractToken = (data: any, candidateKeys: string[]): string | undefined => {
    if (!data || typeof data !== "object") return undefined;

    for (const key of candidateKeys) {
        if (typeof data[key] === "string" && data[key]) return data[key];
    }

    const nestedObjects = [
        data.data,
        data.credentials,
        data.tokens,
        data.data?.credentials,
        data.data?.tokens,
        data.result,
    ];

    for (const obj of nestedObjects) {
        if (obj && typeof obj === "object") {
            for (const key of candidateKeys) {
                if (typeof obj[key] === "string" && obj[key]) return obj[key];
            }
        }
    }

    return undefined;
};

const setAuthHeader = (request: any, token: string) => {
    if (!request) return;
    if (request.headers && typeof request.headers.set === "function") {
        request.headers.set("Authorization", `Bearer ${token}`);
    } else if (request.headers) {
        request.headers["Authorization"] = `Bearer ${token}`;
    } else {
        request.headers = { Authorization: `Bearer ${token}` };
    }
};

api.interceptors.request.use(
    (config) => {
        const accessToken =
            localStorage.getItem("access_token") || sessionStorage.getItem("access_token");

        if (accessToken) {
            setAuthHeader(config, accessToken);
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

export const getRefreshToken = () =>
    localStorage.getItem("refresh_token") || sessionStorage.getItem("refresh_token");

export const saveTokens = (accessToken: string, refreshToken?: string) => {
    if (isRemembered()) {
        localStorage.setItem("access_token", accessToken);
        if (refreshToken) localStorage.setItem("refresh_token", refreshToken);
    } else {
        sessionStorage.setItem("access_token", accessToken);
        if (refreshToken) sessionStorage.setItem("refresh_token", refreshToken);
    }
};

let isRedirecting = false;
export const clearTokensAndRedirect = () => {
    localStorage.removeItem("access_token");
    sessionStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    sessionStorage.removeItem("refresh_token");

    // Avoid multiple redirects or reloading if already on login/root
    if (isRedirecting) return;
    const currentPath = window.location.pathname;
    if (currentPath === "/" || currentPath === "/login") return;

    isRedirecting = true;
    console.warn("Session expired or unauthorized. Redirecting to login...");
    window.location.href = "/";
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

const requestNewTokens = async (refreshToken: string) => {
    const headers = {
        Authorization: `Bearer ${refreshToken}`,
        "x-refresh-token": refreshToken,
    };

    // First try GET with withCredentials and Authorization headers
    try {
        const response = await axios.get(`${baseURL}/api/v1/admin/auth/refresh-token`, {
            headers,
            withCredentials: true,
            timeout: 15000,
        });
        return response.data;
    } catch (getErr: any) {
        const status = getErr?.response?.status;
        // If GET returned 404 or 405 Method Not Allowed, fallback to POST
        if (status === 404 || status === 405 || status === 400) {
            const postResponse = await axios.post(
                `${baseURL}/api/v1/admin/auth/refresh-token`,
                {
                    refreshToken,
                    refresh_token: refreshToken,
                },
                {
                    headers,
                    withCredentials: true,
                    timeout: 15000,
                }
            );
            return postResponse.data;
        }
        throw getErr;
    }
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const status = error?.response?.status;
        const originalRequest = error?.config;

        if (!originalRequest) {
            return Promise.reject(error);
        }

        const url = (originalRequest.url || "").toLowerCase();
        const isAuthEndpoint =
            url.includes("/admin/auth/login") ||
            url.includes("/admin/auth/refresh-token") ||
            url.includes("/admin/auth/logout");

        if (status === 401 && !originalRequest._retry && !isAuthEndpoint) {
            if (isRefreshing) {
                // Queue this request until refresh completes
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        setAuthHeader(originalRequest, token as string);
                        return api(originalRequest);
                    })
                    .catch((err) => Promise.reject(err));
            }

            const currentRefreshToken = getRefreshToken();
            if (!currentRefreshToken) {
                // No refresh token available, session is expired
                clearTokensAndRedirect();
                return Promise.reject(error);
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const data = await requestNewTokens(currentRefreshToken);

                const newAccessToken = extractToken(data, [
                    "access_token",
                    "accessToken",
                    "token",
                    "jwt",
                ]);
                const newRefreshToken = extractToken(data, [
                    "refresh_token",
                    "refreshToken",
                ]);

                if (!newAccessToken) {
                    throw new Error("No access token found in refresh response");
                }

                // Keep existing refresh token if server didn't issue a new one
                saveTokens(newAccessToken, newRefreshToken || currentRefreshToken);
                processQueue(null, newAccessToken);

                // Retry original failed request with the new token
                setAuthHeader(originalRequest, newAccessToken);
                return api(originalRequest);
            } catch (refreshError: any) {
                processQueue(refreshError, null);

                // Only wipe tokens if refresh was explicitly rejected with 401/403
                const refreshStatus = refreshError?.response?.status;
                if (refreshStatus === 401 || refreshStatus === 403 || !currentRefreshToken) {
                    clearTokensAndRedirect();
                }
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

