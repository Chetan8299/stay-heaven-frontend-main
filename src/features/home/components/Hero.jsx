import { heroArt } from "@/features/home/art/hero";
import { allCities } from "@/features/hotels/data/cities";
import Art from "./Art";
import PopHeading from "./PopHeading";

const Hero = ({ heroRef, searchTerm, setSearchTerm, onSearch, scrollTo }) => (
    <div id="top" className="sh-hero" ref={heroRef}>
        <div className="sh-stage">
            <Art
                markup={heroArt}
                viewBox="106 0 1440 900"
                preserveAspectRatio="xMidYMid slice"
                label="A pink palace hotel with blue domes on a busy Indian street"
                data-part="scene"
            />
            <div className="sh-hero-copy" data-part="copy">
                <PopHeading as="h1">Great hotels, all over India</PopHeading>
                <p className="sh-lead">
                    Find a room, book it and pay in minutes. Or tell the concierge what
                    you want.
                </p>
                <form
                    className="sh-search"
                    onSubmit={(e) => {
                        e.preventDefault();
                        onSearch(searchTerm.trim());
                    }}
                >
                    <label htmlFor="home-search">
                        Where to?
                        <input
                            id="home-search"
                            type="text"
                            list="home-cities"
                            autoComplete="off"
                            placeholder="City, state or hotel"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </label>
                    <datalist id="home-cities">
                        {allCities.map(({ name }) => (
                            <option key={name} value={name} />
                        ))}
                    </datalist>
                    <button className="sh-btn">Find stays</button>
                </form>
            </div>
            <button
                type="button"
                className="sh-sticker"
                data-part="sticker"
                onClick={() => scrollTo("concierge")}
            >
                Meet
                <br />
                the new
                <br />
                concierge
            </button>
            <div className="sh-inside" data-part="inside" aria-hidden="true">
                Come on in
            </div>
        </div>
    </div>
);

export default Hero;
