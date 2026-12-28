import { get, post } from "@/shared/services/api";

export const getCurrentUser = () => get("/user/current-user");

export const login = (identity, password) =>
    post("/user/login", { identity, password });

export const logout = () => post("/user/logout");

export const register = (user) => post("/user/register", user);

export const sendOtp = (email) => post("/user/send-otp", { email });

export const verifyOtp = (email, otp) => post("/user/verify-otp", { email, otp });

export const requestPasswordReset = (identity) =>
    post("/user/forgot-password", { identity });

export const resetPassword = (id, token, password) =>
    post(`/user/reset-password/${id}/${token}`, { password });
