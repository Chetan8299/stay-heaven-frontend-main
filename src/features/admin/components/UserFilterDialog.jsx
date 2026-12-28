import FilterDialog from "@/shared/components/FilterDialog";

const GROUPS = [
    {
        title: "Admin Status",
        name: "isAdmin",
        options: [
            ["false", "Not Admin"],
            ["true", "Is Admin"],
        ],
    },
    {
        title: "Seller Status",
        name: "isCreator",
        options: [
            ["false", "Not Seller"],
            ["true", "Is Seller"],
        ],
    },
    {
        title: "Ban Status",
        name: "isban",
        options: [
            ["false", "Not Banned"],
            ["true", "Banned"],
        ],
    },
];

const UserFilterDialog = ({ filters }) => (
    <FilterDialog filters={filters} groups={GROUPS} />
);

export default UserFilterDialog;
