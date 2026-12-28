export const SORTS = {
    rating: { label: "Top rated", compare: (a, b) => b.rating - a.rating },
    price: { label: "Lowest price", compare: (a, b) => a.price - b.price },
    guests: { label: "Biggest rooms", compare: (a, b) => b.maxGuests - a.maxGuests },
};

export const hasFacility = (hotel, name) =>
    (hotel.facilities ?? []).some((facility) => facility.trim().toLowerCase() === name);

export const withFacilities = (hotels, wanted) =>
    hotels.filter((hotel) => wanted.every((name) => hasFacility(hotel, name)));

/** Hotels in a city, whatever the letter case. No city means everywhere. */
export const inCity = (hotels, city) =>
    hotels.filter((hotel) => !city || hotel.city.toLowerCase() === city.toLowerCase());

/** The city names hotels are in, once each and in order. */
export const cityNames = (hotels) => {
    const names = new Map();
    for (const { city } of hotels) {
        const key = city.toLowerCase();
        if (!names.has(key)) names.set(key, city);
    }
    return [...names.values()].sort((a, b) => a.localeCompare(b));
};

export const pickStays = (hotels, { wanted, city, sort, limit }) =>
    inCity(withFacilities(hotels, wanted), city)
        .sort(SORTS[sort].compare)
        .slice(0, limit);
