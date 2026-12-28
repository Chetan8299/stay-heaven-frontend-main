import { useState } from "react";
import { facadeArt } from "@/features/home/art/buildings";
import Art from "./Art";

/** The hotel's first photo, or a drawing when there is none or it fails. */
const StayPhoto = ({ hotel, index }) => {
    const [failed, setFailed] = useState(false);
    const photo = hotel.images?.[0];

    if (!photo || failed) {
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
            src={photo}
            alt=""
            loading="lazy"
            className="sh-photo"
            onError={() => setFailed(true)}
        />
    );
};

export default StayPhoto;
