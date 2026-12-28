/** 28/12/2026 */
export const formatDate = (date) => new Date(date).toLocaleDateString("en-GB");

/** 28 Dec 2026 */
export const formatDay = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

/** 28-12-2026 */
export const formatDashedDate = (date) => formatDate(date).replaceAll("/", "-");

/** 11:39 PM - 28/12/2026 */
export const formatDateTime = (date) => {
    const time = new Date(date).toLocaleTimeString("en-US", {
        hour12: true,
        hour: "numeric",
        minute: "numeric",
    });
    return `${time} - ${formatDate(date)}`;
};

/** 2,500 or N/A */
export const formatAmount = (amount) =>
    typeof amount === "number" ? amount.toLocaleString("en-IN") : "N/A";

/** ₹2,500.00 */
export const formatPrice = (price) =>
    price.toLocaleString("en-IN", {
        maximumFractionDigits: 2,
        style: "currency",
        currency: "INR",
    });

const UNITS = [
    [1e12, "T"],
    [1e9, "B"],
    [1e6, "M"],
    [1e3, "K"],
];

/** 2.5K */
export const formatCompact = (value) => {
    const unit = UNITS.find(([size]) => value >= size);
    return unit ? (value / unit[0]).toFixed(1) + unit[1] : String(value);
};
