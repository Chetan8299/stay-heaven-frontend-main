import FilterDialog from "@/shared/components/FilterDialog";

const GROUPS = [
    {
        title: "Admins",
        name: "isAdmin",
        options: [
            ["false", "Not an admin"],
            ["true", "Admin"],
        ],
    },
    {
        title: "Sellers",
        name: "isCreator",
        options: [
            ["false", "Not a seller"],
            ["true", "Seller"],
        ],
    },
    {
        title: "Bans",
        name: "isban",
        options: [
            ["false", "Not banned"],
            ["true", "Banned"],
        ],
    },
];

const UserFilterDialog = ({ filters }) => (
    <FilterDialog filters={filters} groups={GROUPS} />
);

export default UserFilterDialog;
