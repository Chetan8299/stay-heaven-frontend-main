import useAdminHotelList from "./useAdminHotelList";

export default function useHotelRequests() {
    const { isLoading, hotels, approveHotel } = useAdminHotelList();

    return {
        isLoading,
        hotels: hotels.filter((hotel) => hotel.approvalStatus === "pending"),
        approveHotel,
    };
}
