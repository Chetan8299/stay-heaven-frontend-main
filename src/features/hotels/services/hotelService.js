import { get, post } from "@/shared/services/api";

export const getHotels = async () => (await get("/hotel/hotels")).hotels;

export const getHotel = async (id) => (await get(`/hotel/${id}`)).hotel;

export const searchHotels = async (query) =>
    (await post(`/hotel/search?${query}`)).hotels;

export const createHotel = (hotel) => post("/hotel/create", hotel);

export const editHotel = (hotel) => post("/hotel/edit", { hotel });

export const requestHotelDeletion = (id, reason) =>
    post("/hotel/delete-request", { id, reason });

export const undoHotelDeletion = (id) => post("/hotel/undo-delete-request", { id });

export const deleteHotel = (id) => post("/hotel/delete-my-created-places", { id });
