import { matchesSearch, sortBy } from "@/shared/lib/tableFilters";

/** Hotels to show for a table's filters (see useTableFilters). */
export default function filterHotels(hotels, { applied, search }) {
    const visible = hotels.filter(
        (hotel) =>
            (!applied.status || hotel.approvalStatus === applied.status) &&
            matchesSearch(search, [
                hotel.title,
                hotel.city,
                hotel.state,
                hotel.owner?.username,
            ]),
    );
    return sortBy(visible, applied.sort, { p: "price", r: "revenue" });
}
