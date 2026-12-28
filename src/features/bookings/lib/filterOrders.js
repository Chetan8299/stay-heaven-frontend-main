import { matchesSearch, sortBy } from "@/shared/lib/tableFilters";

/** Orders to show for a table's filters (see useTableFilters). */
export default function filterOrders(orders, { applied, search }) {
    const visible = orders.filter(
        (order) =>
            (!applied.status || order.approvalStatus === applied.status) &&
            matchesSearch(search, [order.hotel.title]),
    );
    return sortBy(visible, applied.sort, { p: "amount" });
}
