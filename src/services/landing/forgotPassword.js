import { usePrivateApi, usePublicApi } from "../../api/axiosInstance"

export const fogotPassword = async (email) => {
    const { code, message, status, data } = await usePublicApi.post("/forgot-password", email);
    return { code, message, status, data };
}

export const passwordReset = async (detail) => {
    const { code, message, status, data } = await usePrivateApi.post("/reset-password", detail);
    return { code, message, status, data };
}