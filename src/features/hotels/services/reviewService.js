import { post } from "@/shared/services/api";

export const createReview = (hotelId, review) =>
    post(`/comment/create/${hotelId}`, review);

export const deleteReview = (id, hotelId) => post(`/comment/delete/${id}`, { hotelId });
