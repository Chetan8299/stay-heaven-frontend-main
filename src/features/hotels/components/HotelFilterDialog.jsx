import FilterDialog from "@/shared/components/FilterDialog";

const GROUPS = [
    {
        title: "Order by",
        name: "sort",
        options: [
            ["p-lowToHigh", "Lowest price"],
            ["p-highToLow", "Highest price"],
            ["r-lowToHigh", "Lowest earnings"],
            ["r-highToLow", "Highest earnings"],
        ],
    },
    {
        title: "Status",
        name: "status",
        options: [
            ["pending", "Waiting"],
            ["approved", "Approved"],
            ["rejected", "Rejected"],
        ],
    },
];

const HotelFilterDialog = ({ filters }) => (
    <FilterDialog filters={filters} groups={GROUPS} />
);

export default HotelFilterDialog;
