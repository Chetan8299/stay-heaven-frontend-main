import FilterDialog from "@/shared/components/FilterDialog";

const OrderFilterDialog = ({ filters, sortTitle }) => (
    <FilterDialog
        filters={filters}
        groups={[
            {
                title: sortTitle,
                name: "sort",
                options: [
                    ["p-lowToHigh", "Low to High"],
                    ["p-highToLow", "High to Low"],
                ],
            },
            {
                title: "Status:",
                name: "status",
                options: [
                    ["confirmed", "Confirmed"],
                    ["cancelled", "Cancelled"],
                    ["in-progress", "In-progress"],
                ],
            },
        ]}
    />
);

export default OrderFilterDialog;
