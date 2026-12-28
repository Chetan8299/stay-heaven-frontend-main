import { towerArt } from "@/shared/art/buildings";
import useHostEarnings from "@/features/home/hooks/useHostEarnings";
import { formatAmount } from "@/shared/lib/format";
import Art from "@/shared/components/Art";
import PopHeading from "@/shared/components/PopHeading";
import Slider from "./Slider";

const HostEarnings = ({ startHosting, hostButtonText }) => {
    const host = useHostEarnings();

    return (
        <section id="host" className="sh-band sh-scallop sh-host">
            <div className="sh-in">
                <div className="sh-head">
                    <PopHeading>Got rooms? Open your doors</PopHeading>
                    <p className="sh-lead">
                        List your hotel, get approved and start taking bookings. We keep
                        5% of each one, you keep the rest.
                    </p>
                </div>
                <div className="sh-host-grid">
                    <div>
                        <Slider
                            id="host-rooms"
                            label="Rooms"
                            min={1}
                            max={24}
                            value={host.rooms}
                            onChange={host.setRooms}
                        />
                        <Slider
                            id="host-price"
                            label="Price per night"
                            min={500}
                            max={15000}
                            step={100}
                            value={host.price}
                            display={`₹${formatAmount(host.price)}`}
                            onChange={host.setPrice}
                        />
                        <Slider
                            id="host-nights"
                            label="Nights booked a month"
                            min={1}
                            max={30}
                            value={host.nights}
                            onChange={host.setNights}
                        />
                        <p className="sh-big">₹{formatAmount(host.share)}</p>
                        <dl className="sh-sum">
                            <div>
                                <dt>Your share for the month</dt>
                            </div>
                            <div>
                                <dt>Guests pay</dt>
                                <dd>₹{formatAmount(host.gross)}</dd>
                            </div>
                            <div>
                                <dt>StayHeaven&apos;s 5%</dt>
                                <dd>−₹{formatAmount(host.fee)}</dd>
                            </div>
                        </dl>
                        <button type="button" className="sh-btn" onClick={startHosting}>
                            {hostButtonText}
                        </button>
                    </div>
                    <Art
                        svgRef={host.towerRef}
                        markup={towerArt(host.rooms)}
                        viewBox="0 0 520 700"
                        label="Your hotel, one window for each room"
                        data-rise
                    />
                </div>
            </div>
        </section>
    );
};

export default HostEarnings;
