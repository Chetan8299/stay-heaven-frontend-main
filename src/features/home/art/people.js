import {
    MANGO,
    HOT_PINK,
    INK,
    RED,
    SKY,
    LEAF,
    WHITE,
    box,
    circle,
    repeat,
} from "@/shared/art/shapes";

export const conciergeArt = `<ellipse cx="240" cy="300" rx="230" ry="220" fill="#5a1433"/><path d="M50 560q0-170 120-186h140q120 16 120 186z" fill="${HOT_PINK}"/><path d="M290 374q140 10 140 186H300z" fill="#bf2c65"/><path d="M196 370h88l-44 70z" fill="${WHITE}"/><path d="M212 396l28 14 28-14v34l-28-12-28 12z" fill="${INK}"/>${[460, 500, 540].map((y) => circle(210, y, 9, MANGO) + circle(270, y, 9, MANGO)).join("")}<path d="M54 470h62v20H48zm310 0h62l6 20h-68z" fill="${MANGO}"/>
<g data-part="face"><rect x="204" y="320" width="72" height="66" rx="30" fill="#9c5529"/><ellipse cx="240" cy="260" rx="102" ry="108" fill="#b86a3c"/><path d="M240 368c60 0 102-46 102-108 0-20-4-38-12-54 0 80-30 130-90 162z" fill="#9c5529"/>${circle(138, 268, 20, "#b86a3c")}${circle(342, 268, 20, "#9c5529")}
${circle(198, 246, 24, WHITE)}${circle(282, 246, 24, WHITE)}<g data-part="eyes">${circle(198, 248, 12, INK)}${circle(282, 248, 12, INK)}${circle(202, 243, 4, WHITE)}${circle(286, 243, 4, WHITE)}</g><path d="M170 214q26-20 50-4m40 0q26-16 50 4" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M232 262q-10 28 10 28" stroke="#8a4a22" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M240 304c-20-14-44-10-56 6-12 14-32 12-40-2 0 32 36 44 62 34 16-4 26-14 34-22 8 8 18 18 34 22 26 10 62-2 62-34-8 14-28 16-40 2-12-16-36-20-56-6z" fill="${INK}"/><path d="M220 340q20 14 40 0" stroke="${RED}" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M142 196q-6-104 98-108 104 4 98 108-98-34-196 0z" fill="${HOT_PINK}"/><path d="M290 100q50 26 48 96-24-8-48-12z" fill="#bf2c65"/><path d="M136 200q104-44 208 0l-2-26q-102-38-204 0z" fill="${MANGO}"/>${circle(240, 88, 12, MANGO)}</g>
<g data-part="bell"><path d="M356 452q4-46 50-46t50 46z" fill="${MANGO}"/><path d="M416 408q38 6 40 44h-28z" fill="#f29b12"/><rect x="346" y="450" width="120" height="14" rx="7" fill="${WHITE}"/>${circle(406, 402, 9, WHITE)}</g>`;

const skin = ["#b86a3c", "#8a4a22", "#d99560", "#9c5529"],
    hair = [INK, "#5a1433", "#1d0a12", INK],
    blanket = [MANGO, RED, SKY, LEAF];
/** Bed number r with n guests asleep in it. */
export const bedArt = (r, n) =>
    `${box(10, 20, 280, 190, INK, 34)}${box(26, 70, 248, 140, WHITE, 26)}${repeat(
        n,
        (k) => {
            const x = n > 1 ? 92 + k * 116 : 150,
                s = (r * 2 + k) % 4;
            return (
                box(x - 46, 72, 92, 54, "#ffe3ee", 20) +
                `<path d="M${x - 34} 110q-6-62 34-62t34 62z" fill="${hair[s]}"/>` +
                circle(x, 98, 27, skin[s]) +
                `<path d="M${x - 14} 97q5 5 10 0m8 0q5 5 10 0M${x - 5} 109q5 4 10 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
            );
        },
    )}<path d="M26 146q124-34 248 0v42a22 22 0 0 1-22 22H48a22 22 0 0 1-22-22z" fill="${blanket[r % 4]}"/><path d="M200 128q44 4 74 18v42a22 22 0 0 1-22 22h-52z" fill="rgb(59 10 32/.15)"/>`;
