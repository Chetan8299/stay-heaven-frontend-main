const PLATFORM_SHARE = 0.05;

const toPaise = (amount) => Math.round(amount * 100) / 100;

/** What StayHeaven keeps of a booking, in rupees. */
export const platformFee = (amount) => toPaise(amount * PLATFORM_SHARE);

/** What the host gets of a booking, in rupees. */
export const hostShare = (amount) => toPaise(amount - amount * PLATFORM_SHARE);
