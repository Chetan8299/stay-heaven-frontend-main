import { Fragment } from "react";
import { cities } from "@/features/hotels/data/cities";

const CityMarquee = () => (
    <div className="sh-marquee" aria-hidden="true">
        <div data-marquee>
            {[0, 1, 2].map((copy) =>
                cities.map(({ name }) => (
                    <Fragment key={name + copy}>
                        <span>{name}</span>
                        <svg viewBox="0 0 24 24">
                            <path d="M1 12 23 2l-6 20-5-7z" fill="#ff7bac" />
                            <path d="M12 15 23 2l-6 20z" fill="#fff9fb" />
                        </svg>
                    </Fragment>
                )),
            )}
        </div>
    </div>
);

export default CityMarquee;
