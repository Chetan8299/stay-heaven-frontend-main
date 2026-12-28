import filterHotels from "@/features/hotels/lib/filterHotels";
import useTableFilters from "@/shared/hooks/useTableFilters";
import useAdminHotelList from "./useAdminHotelList";

export default function useAdminHotels() {
    const { isLoading, hotels, approveHotel } = useAdminHotelList();
    const filters = useTableFilters();

    return {
        isLoading,
        filters,
        hotels: filterHotels(hotels, filters),
        approveHotel,
    };
}
