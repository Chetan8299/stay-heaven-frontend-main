import { Link } from "react-router-dom";
import BecomeSellerForm from "@/features/seller/components/BecomeSellerForm";
import useBecomeSeller from "@/features/seller/hooks/useBecomeSeller";
import { MANGO, SKY } from "@/shared/art/shapes";
import { keyArt } from "@/shared/art/steps";
import LoginNeeded from "@/shared/components/LoginNeeded";
import MessagePage from "@/shared/components/MessagePage";
import PopHeading from "@/shared/components/PopHeading";
import SitePage from "@/shared/components/SitePage";
import useSiteMotion from "@/shared/hooks/useSiteMotion";
import "@/shared/components/DashboardLayout.css";
import "@/features/seller/components/HotelForm.css";
import "./BecomeSeller.css";

const BecomeSeller = () => {
    const seller = useBecomeSeller();
    const motion = useSiteMotion();

    if (!seller.isLoggedIn) return <LoginNeeded text="Log in to become a seller." />;
    if (seller.isSeller) {
        return (
            <MessagePage
                title="You're a host"
                text="Your desk is ready. Add a hotel and start taking bookings."
                color={MANGO}
                art={keyArt}
            >
                <Link to="/seller/dashboard" className="sh-btn">
                    Go to your dashboard
                </Link>
            </MessagePage>
        );
    }
    if (seller.sellerRequestMade) {
        return (
            <MessagePage
                title="Request sent"
                text="An admin is checking your documents. You can add hotels once they approve you."
                color={SKY}
                art={keyArt}
            >
                <Link to="/" className="sh-btn">
                    Back to the lobby
                </Link>
            </MessagePage>
        );
    }

    return (
        <SitePage motion={motion}>
            <section className="sh-page-top sh-become-seller">
                <div className="sh-in">
                    <div>
                        <PopHeading as="h1">Become a seller</PopHeading>
                        <p className="sh-lead">
                            Send us your address and two documents. An admin checks
                            them, then you can rent out your rooms.
                        </p>
                    </div>
                    <BecomeSellerForm {...seller} />
                </div>
            </section>
        </SitePage>
    );
};

export default BecomeSeller;
