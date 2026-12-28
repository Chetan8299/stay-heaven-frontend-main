import { MANGO, PINK, SKY, WHITE } from "@/features/home/art/shapes";
import { calendarArt, keyArt, paymentArt, searchArt } from "@/features/home/art/steps";

export const bookingSteps = [
    {
        title: "Search",
        text: "Type a city or a hotel, then narrow it by price, rating and what the room comes with.",
        color: MANGO,
        art: searchArt,
    },
    {
        title: "Choose dates and rooms",
        text: "Add guests, nights and rooms. The total updates as you go, before you pay anything.",
        color: PINK,
        art: calendarArt,
    },
    {
        title: "Pay with Razorpay",
        text: "Pay securely without leaving the site. Your booking then goes to the host.",
        color: SKY,
        art: paymentArt,
    },
    {
        title: "Get the key",
        text: "The host confirms and your booking updates by itself, with no need to refresh.",
        color: WHITE,
        art: keyArt,
    },
];
