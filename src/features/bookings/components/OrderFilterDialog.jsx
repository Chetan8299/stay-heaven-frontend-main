import FilterDialog from "@/shared/components/FilterDialog";

const GROUPS = [
    {
        title: "Order by amount",
        name: "sort",
        options: [
            ["p-lowToHigh", "Lowest first"],
            ["p-highToLow", "Highest first"],
        ],
    },
    {
        title: "Status",
        name: "status",
        options: [
            ["in-progress", "Waiting"],
            ["confirmed", "Confirmed"],
            ["cancelled", "Cancelled"],
        ],
    },
];

const OrderFilterDialog = ({ filters }) => (
    <FilterDialog filters={filters} groups={GROUPS} />
);

export default OrderFilterDialog;
