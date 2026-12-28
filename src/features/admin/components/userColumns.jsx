import Person from "@/features/admin/components/Person";
import DocumentLink from "@/shared/components/DocumentLink";

/** The columns both tables of users start with. */
export const userColumns = [
    { header: "User", cell: (user) => <Person user={user} /> },
    {
        header: "Contact",
        cell: (user) => (
            <>
                {user.email}
                <small>+91 {user.phoneNumber}</small>
                {user.address && <small>{user.address}</small>}
            </>
        ),
    },
    {
        header: "Papers",
        cell: (user) =>
            user.aadhaar || user.pan ? (
                <>
                    <DocumentLink url={user.aadhaar}>Aadhaar</DocumentLink>
                    <br />
                    <DocumentLink url={user.pan}>PAN</DocumentLink>
                </>
            ) : (
                "None"
            ),
    },
];
