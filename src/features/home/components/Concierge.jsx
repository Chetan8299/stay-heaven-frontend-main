import { Link } from "react-router-dom";
import { conciergeArt } from "@/features/home/art/people";
import { conciergePrompts } from "@/features/home/data/conciergePrompts";
import { formatAmount } from "@/shared/lib/format";
import Art from "@/shared/components/Art";
import PopHeading from "@/shared/components/PopHeading";
import StayPhoto from "@/features/hotels/components/StayPhoto";

const Concierge = ({ example, isLoggedIn, askConcierge }) => (
    <section id="concierge" className="sh-band sh-scallop sh-concierge">
        <div className="sh-in">
            <div className="sh-head">
                <PopHeading>Just ask the concierge</PopHeading>
                <p className="sh-lead">
                    It finds hotels, books rooms, shows your bookings and passes on
                    complaints. {!isLoggedIn && "Log in to start chatting."}
                </p>
            </div>
            <div className="sh-concierge-grid">
                <Art
                    markup={conciergeArt}
                    viewBox="0 0 480 560"
                    label="A moustached concierge in a pink cap"
                    data-part="concierge"
                />
                <div className="sh-chat" data-swing>
                    <p className="sh-chat-note">Example chat</p>
                    <div className="sh-log">
                        <p>Namaste! Where are we sending you this time?</p>
                        {example && (
                            <>
                                <p className="is-me">
                                    Find me a stay in {example.city}
                                </p>
                                <div>
                                    {example.title} is ₹{formatAmount(example.price)} a
                                    night. Want me to book it?
                                    <Link
                                        to={`/hotel/${example._id}`}
                                        className="sh-hit"
                                    >
                                        <StayPhoto
                                            src={example.images?.[0]}
                                            index={1}
                                        />
                                        <span>
                                            <b>{example.title}</b>
                                            {example.city}
                                        </span>
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="sh-ask">
                        {conciergePrompts.map((prompt) => (
                            <button
                                type="button"
                                key={prompt}
                                onClick={() => askConcierge(prompt)}
                            >
                                {prompt}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default Concierge;
