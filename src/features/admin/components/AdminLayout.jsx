import {
    Building2,
    CalendarCheck,
    ClipboardCheck,
    LayoutDashboard,
    Trash2,
    UserPlus,
    Users,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { SKY } from "@/shared/art/shapes";
import { keyArt } from "@/shared/art/steps";
import DashboardLayout from "@/shared/components/DashboardLayout";
import LoginNeeded from "@/shared/components/LoginNeeded";
import MessagePage from "@/shared/components/MessagePage";

const LINKS = [
    { path: "/admin/dashboard", label: "Dashboard", Icon: LayoutDashboard },
    { path: "/admin/hotel-requests", label: "New hotels", Icon: ClipboardCheck },
    { path: "/admin/hotels-delete-request", label: "Delete requests", Icon: Trash2 },
    { path: "/admin/become-seller", label: "New sellers", Icon: UserPlus },
    { path: "/admin/hotels", label: "Hotels", Icon: Building2 },
    { path: "/admin/users", label: "Users", Icon: Users },
    { path: "/admin/bookings", label: "Bookings", Icon: CalendarCheck },
];

const AdminLayout = () => {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);

    if (!isLoggedIn) return <LoginNeeded text="Log in to open the back office." />;
    if (!user.isAdmin) {
        return (
            <MessagePage
                title="Staff only"
                text="You need an admin account to go through this door."
                color={SKY}
                art={keyArt}
            >
                <Link to="/" className="sh-btn">
                    Back to the lobby
                </Link>
            </MessagePage>
        );
    }
    return <DashboardLayout label="Admin pages" links={LINKS} color="#d5f1fb" />;
};

export default AdminLayout;
