import {
    Building2,
    CalendarCheck,
    CirclePlus,
    Inbox,
    LayoutDashboard,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { MANGO } from "@/shared/art/shapes";
import { keyArt } from "@/shared/art/steps";
import DashboardLayout from "@/shared/components/DashboardLayout";
import LoginNeeded from "@/shared/components/LoginNeeded";
import MessagePage from "@/shared/components/MessagePage";

const LINKS = [
    { path: "/seller/dashboard", label: "Dashboard", Icon: LayoutDashboard },
    { path: "/seller/order-requests", label: "New bookings", Icon: Inbox },
    { path: "/seller/bookings", label: "All bookings", Icon: CalendarCheck },
    { path: "/seller/hotels", label: "Your hotels", Icon: Building2 },
    { path: "/seller/requests", label: "Add a hotel", Icon: CirclePlus },
];

const SellerLayout = () => {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);

    if (!isLoggedIn) return <LoginNeeded text="Log in to run your hotels." />;
    if (!user.isCreator) {
        return (
            <MessagePage
                title="Hosts only"
                text="This part of the hotel is for people who rent out rooms."
                color={MANGO}
                art={keyArt}
            >
                <Link to="/sellerForm" className="sh-btn">
                    Become a seller
                </Link>
            </MessagePage>
        );
    }
    return <DashboardLayout label="Host pages" links={LINKS} color="#ffe3ee" />;
};

export default SellerLayout;
