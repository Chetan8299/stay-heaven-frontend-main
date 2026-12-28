import { heroArt } from "@/features/home/art/hero";
import StaySearchForm from "@/features/hotels/components/StaySearchForm";
import Art from "@/shared/components/Art";
import PopHeading from "@/shared/components/PopHeading";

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
                <StaySearchForm
                    value={searchTerm}
                    onChange={setSearchTerm}
                    onSearch={onSearch}
                />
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
