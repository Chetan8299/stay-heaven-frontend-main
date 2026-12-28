import { post } from "@/shared/services/api";

export const updateProfile = (details) => post("/user/update-account-details", details);
