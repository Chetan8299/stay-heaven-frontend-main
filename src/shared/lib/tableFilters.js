/** Sorts by a filter option such as "p-lowToHigh", without changing the list. */
export function sortBy(list, option, fields) {
    if (!option) return list;
    const [key, direction] = option.split("-");
    const field = fields[key];
    const sign = direction === "lowToHigh" ? 1 : -1;
    return [...list].sort((a, b) => sign * (a[field] - b[field]));
}

/** True when any of the values contains the search text, ignoring case. */
export function matchesSearch(search, values) {
    const text = search.toLowerCase();
    return !text || values.some((value) => value?.toLowerCase().includes(text));
}
