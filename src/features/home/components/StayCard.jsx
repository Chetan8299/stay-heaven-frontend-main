import { Link } from "react-router-dom";
import { FACILITIES } from "@/features/hotels/data/facilities";
import { hasFacility } from "@/features/home/lib/pickStays";
import { formatAmount } from "@/shared/lib/format";
import StayPhoto from "./StayPhoto";

const StayCard = ({ hotel, index }) => (
    <article className="sh-stay">
        <StayPhoto hotel={hotel} index={index} />
        <div>
            <h3>{hotel.title}</h3>
            <p className="sh-stay-row">
                <span>{hotel.city}</span>
                <span>{hotel.rating ? `Rated ${hotel.rating.toFixed(1)}` : "New"}</span>
            </p>
            <p>
                {FACILITIES.filter(({ name }) => hasFacility(hotel, name))
                    .map(({ label }) => label)
                    .join(", ")}
            </p>
            <div className="sh-stay-foot">
                <span className="sh-price">
                    ₹{formatAmount(hotel.price)}
                    <small>a night</small>
                </span>
                <Link
                    to={`/hotel/${hotel._id}`}
                    className="sh-btn sh-btn-pink"
                    aria-label={`View ${hotel.title}`}
                >
                    View stay
                </Link>
            </div>
        </div>
    </article>
);

export default StayCard;
