import { useState } from "react";
import { facadeArt } from "@/shared/art/buildings";
import Art from "@/shared/components/Art";

/** A hotel's photo, or a drawing when there is none or it fails to load. */
const StayPhoto = ({ src, index = 0 }) => {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return (
            <Art
                markup={facadeArt(index)}
                viewBox="0 0 330 330"
                preserveAspectRatio="xMidYMax slice"
                className="sh-photo"
            />
        );
    }
    return (
        <img
            src={src}
            alt=""
            loading="lazy"
            className="sh-photo"
            onError={() => setFailed(true)}
        />
    );
};

export default StayPhoto;
