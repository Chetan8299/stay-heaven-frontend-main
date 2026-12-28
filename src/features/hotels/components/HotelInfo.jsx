import { MapPin } from "lucide-react";
import { FACILITIES } from "@/features/hotels/data/facilities";
import { hasFacility } from "@/features/hotels/lib/pickStays";
import { roomArt, roomClass } from "@/shared/art/room";
import Art from "@/shared/components/Art";

const art = roomArt("hotel-room");

const HotelInfo = ({ hotel, openMap }) => {
    const facilities = FACILITIES.filter(({ name }) => hasFacility(hotel, name));

    return (
        <div className="sh-hotel-info">
            <section>
                <h2>About this stay</h2>
                <p className="sh-description">{hotel.description}</p>
            </section>
            {facilities.length > 0 && (
                <section>
                    <h2>What&apos;s in the room</h2>
                    <ul className="sh-facilities">
                        {facilities.map(({ name, label, Icon }) => (
                            <li key={name}>
                                <Icon aria-hidden="true" />
                                {label}
                            </li>
                        ))}
                    </ul>
                    <Art
                        markup={art}
                        viewBox="0 0 1200 900"
                        className={roomClass(facilities.map(({ name }) => name))}
                    />
                    <p className="sh-note">Our drawing, not the actual room.</p>
                </section>
            )}
            <section>
                <h2>Finding it</h2>
                <address>
                    {hotel.address}
                    <br />
                    <span className="sh-place">{hotel.city}</span>, {hotel.state}{" "}
                    {hotel.pinCode}
                </address>
                <button type="button" className="sh-btn" onClick={openMap}>
                    <MapPin size={20} strokeWidth={3} />
                    Get directions
                </button>
            </section>
        </div>
    );
};

export default HotelInfo;
