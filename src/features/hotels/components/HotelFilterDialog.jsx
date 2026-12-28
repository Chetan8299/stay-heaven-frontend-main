import FilterDialog from "@/shared/components/FilterDialog";

const GROUPS = [
    {
        title: "Sort By",
        name: "sort",
        options: [
            ["p-lowToHigh", "Low to High (Price)"],
            ["p-highToLow", "High to Low (Price)"],
        ],
    },
    {
        name: "sort",
        options: [
            ["r-lowToHigh", "Low to High (Revenue)"],
            ["r-highToLow", "High to Low (Revenue)"],
        ],
    },
    {
        title: "Approval Status",
        name: "status",
        options: [
            ["approved", "Approved"],
            ["rejected", "Rejected"],
        ],
    },
];

const HotelFilterDialog = ({ filters }) => (
    <FilterDialog filters={filters} groups={GROUPS} />
);

export default HotelFilterDialog;
