import { bedArt } from "@/features/home/art/people";
import useSplitBill from "@/features/home/hooks/useSplitBill";
import { formatAmount } from "@/shared/lib/format";
import { plural } from "@/shared/lib/plural";
import Art from "@/shared/components/Art";
import PopHeading from "@/shared/components/PopHeading";
import Slider from "./Slider";

const SplitBill = () => {
    const bill = useSplitBill();

    return (
        <section id="split" className="sh-band sh-scallop sh-split">
            <div className="sh-in">
                <div className="sh-head">
                    <PopHeading>Bring friends, split the bill</PopHeading>
                    <p className="sh-lead">
                        Two to a room. Slide until everyone fits and nobody argues.
                    </p>
                </div>
                <div className="sh-split-grid">
                    <div>
                        <Slider
                            id="split-friends"
                            label="Friends"
                            min={1}
                            max={8}
                            value={bill.friends}
                            onChange={bill.setFriends}
                        />
                        <Slider
                            id="split-nights"
                            label="Nights"
                            min={1}
                            max={7}
                            value={bill.nights}
                            onChange={bill.setNights}
                        />
                        <Slider
                            id="split-price"
                            label="Room, per night"
                            min={500}
                            max={15000}
                            step={100}
                            value={bill.price}
                            display={`₹${formatAmount(bill.price)}`}
                            onChange={bill.setPrice}
                        />
                        <p className="sh-big">₹{formatAmount(bill.each)}</p>
                        <p className="sh-lead">
                            each, for {plural(bill.rooms, "room")} and{" "}
                            {plural(bill.nights, "night")}. ₹{formatAmount(bill.total)}{" "}
                            in all.
                        </p>
                    </div>
                    <div className="sh-beds" ref={bill.bedsRef}>
                        {bill.beds.map((guests, room) => (
                            <Art
                                key={room}
                                markup={bedArt(room, guests)}
                                viewBox="0 0 300 220"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SplitBill;
