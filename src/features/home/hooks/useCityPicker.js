import { useState } from "react";
import { cities } from "@/features/hotels/data/cities";
import { inCity } from "@/features/hotels/lib/pickStays";
import { plural } from "@/shared/lib/plural";
import usePop from "./usePop";

export default function useCityPicker(hotels) {
    const [city, setCity] = useState(cities[0].name);
    const count = inCity(hotels, city).length;

    return {
        city,
        setCity,
        buttonText: count ? `See ${plural(count, "stay")}` : `Search ${city}`,
        posterRef: usePop(city, { rotation: -9, scale: 0.93 }),
    };
}
