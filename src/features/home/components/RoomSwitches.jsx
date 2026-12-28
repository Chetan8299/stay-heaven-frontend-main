import { FACILITIES } from "@/features/hotels/data/facilities";
import { roomArt } from "@/features/home/art/room";
import Art from "./Art";
import PopHeading from "./PopHeading";

const art = roomArt("switch-room");

const RoomSwitches = ({ wanted, toggleFacility, matchText, scrollTo }) => (
    <section id="room" className="sh-band sh-scallop sh-room">
        <div className="sh-in">
            <div className="sh-head">
                <PopHeading>Flip a switch, find your room</PopHeading>
                <p className="sh-lead">
                    Turn on what you need. The room fills up and the list of stays gets
                    shorter.
                </p>
            </div>
            <div className="sh-room-grid">
                <Art
                    markup={art}
                    viewBox="0 0 1200 900"
                    label="A hotel room showing the facilities you switch on"
                    className={wanted.map((name) => `has-${name}`).join(" ")}
                    data-grow
                />
                <div>
                    <div className="sh-switches">
                        {FACILITIES.map(({ name, label }) => (
                            <label key={name} htmlFor={`switch-${name}`}>
                                {label}
                                <input
                                    id={`switch-${name}`}
                                    type="checkbox"
                                    role="switch"
                                    checked={wanted.includes(name)}
                                    onChange={() => toggleFacility(name)}
                                />
                            </label>
                        ))}
                    </div>
                    <div className="sh-match">
                        <span aria-live="polite">{matchText}</span>
                        <button
                            type="button"
                            className="sh-btn"
                            onClick={() => scrollTo("stays")}
                        >
                            Show them
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default RoomSwitches;
