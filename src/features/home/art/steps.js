import {
    MANGO,
    PINK,
    HOT_PINK,
    INK,
    RED,
    SKY,
    WHITE,
    arch,
    box,
    circle,
    repeat,
} from "@/shared/art/shapes";

export const searchArt = `${circle(120, 110, 84, INK)}${circle(120, 110, 62, SKY)}${arch(92, 84, 56, 72, PINK)}<path d="M184 172l66 62" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>`;
export const calendarArt = `${box(30, 36, 230, 196, WHITE, 24)}<path d="M30 92V60a24 24 0 0 1 24-24h182a24 24 0 0 1 24 24v32z" fill="${RED}"/><path d="M86 18v40m118-40v40" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>${repeat(10, (i) => box(50 + (i % 5) * 40, 112 + ((i / 5) | 0) * 52, 30, 38, i > 1 && i < 5 ? MANGO : "#ffe3ee", 8))}`;
export const paymentArt = `<g transform="rotate(-8 145 130)">${box(20, 50, 250, 158, INK, 24)}${box(20, 84, 250, 30, HOT_PINK)}${box(44, 146, 52, 36, MANGO, 8)}${box(170, 160, 74, 14, WHITE, 7)}</g>`;
export const keyArt = `${circle(90, 90, 62, MANGO)}${circle(90, 90, 24, WHITE)}<path d="M132 132l110 104m-34-32 26-26m-56-2 24-24" stroke="${MANGO}" stroke-width="28" stroke-linecap="round"/><path d="M60 130l-24 60 40 40 30-54z" fill="${HOT_PINK}"/>`;
