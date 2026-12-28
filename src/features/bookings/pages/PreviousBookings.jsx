import { Link } from "react-router-dom";
import BookingTicket from "@/features/bookings/components/BookingTicket";
import usePreviousBookings from "@/features/bookings/hooks/usePreviousBookings";
import LoginNeeded from "@/shared/components/LoginNeeded";
import PopHeading from "@/shared/components/PopHeading";
import SitePage from "@/shared/components/SitePage";
import useSiteMotion from "@/shared/hooks/useSiteMotion";
import "./PreviousBookings.css";

const PreviousBookings = () => {
    const { isLoggedIn, bookings } = usePreviousBookings();
    const motion = useSiteMotion();

    if (!isLoggedIn) return <LoginNeeded text="Log in to see your bookings." />;

    return (
        <SitePage motion={motion}>
            <section className="sh-page-top sh-bookings">
                <div className="sh-in">
                    <PopHeading as="h1">Your bookings</PopHeading>
                    {bookings.length === 0 && (
                        <div className="sh-none">
                            <h3>No tickets yet</h3>
                            <p>Book a stay and it shows up here.</p>
                            <Link to="/search" className="sh-btn">
                                Find a stay
                            </Link>
                        </div>
                    )}
                    <div className="sh-tickets">
                        {bookings.map((booking, index) => (
                            <BookingTicket
                                key={booking._id}
                                booking={booking}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </SitePage>
    );
};

export default PreviousBookings;
