import bookingsIcon from "@/shared/assets/bookings.png";
import totalIcon from "@/shared/assets/total.png";
import { formatCompact } from "@/shared/lib/format";
import SellerStatCard from "./SellerStatCard";

const HOTEL_ICON = "https://cdn-icons-png.flaticon.com/512/2933/2933921.png";

const SellerStats = ({ isMobile, revenue, hotels, confirmedBookings }) => {
    const cards = [
        { title: "Revenue", value: `₹${formatCompact(revenue)}`, icon: totalIcon },
        { title: "Hotels", value: hotels, icon: HOTEL_ICON },
        { title: "Bookings", value: confirmedBookings, icon: bookingsIcon },
    ];

    return (
        <div
            className={`flex flex-col md:flex-row gap-5 ${isMobile ? "items-center" : ""}`}
        >
            {cards.map((card, index) => (
                <SellerStatCard
                    key={card.title}
                    index={index}
                    isMobile={isMobile}
                    {...card}
                />
            ))}
        </div>
    );
};

export default SellerStats;
