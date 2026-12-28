import {
    MANGO,
    PINK,
    HOT_PINK,
    INK,
    RED,
    SKY,
    LEAF,
    WHITE,
    arch,
    box,
    circle,
    cloud,
    dome,
    palm,
    repeat,
} from "@/shared/art/shapes";

const STYLES = [
    { c: PINK, t: MANGO, roof: "dome" },
    { c: RED, t: WHITE, roof: "flat" },
    { c: LEAF, t: MANGO, roof: "gable" },
    { c: MANGO, t: RED, roof: "dome" },
    { c: HOT_PINK, t: SKY, roof: "dome" },
    { c: SKY, t: PINK, roof: "gable" },
];
/** A hotel front, for hotels whose photo is missing. */
export const facadeArt = (index) => {
    const h = STYLES[index % STYLES.length];
    const g = h.c == SKY || h.c == LEAF ? "#ffe08a" : h.c == MANGO ? PINK : "#d5f1fb",
        sh = "rgb(59 10 32/.18)",
        lit = h.c == MANGO ? WHITE : MANGO;
    return `${box(0, 0, 330, 330, g)}${circle(268, 62, 30, h.c == RED ? MANGO : RED)}${cloud(20, 96, 0.55)}${index % 2 ? palm(296, 300, 150) : palm(30, 300, 130)}
${h.roof == "dome" ? dome(165, 92, 110, h.t, sh) : h.roof == "gable" ? `<path d="M42 104 165 26l123 78z" fill="${h.t}"/><path d="M165 26l123 78H200z" fill="${sh}"/>${circle(165, 76, 13, INK)}` : `${box(120, 48, 90, 44, h.t, 8)}<text x="165" y="80" text-anchor="middle" font-family="Bagel Fat One" font-size="28" fill="${h.t == PINK || h.t == MANGO || h.t == WHITE || h.t == SKY ? INK : WHITE}">hotel</text><path d="M132 92v8m66-8v8" stroke="${INK}" stroke-width="6"/>`}
${box(60, 92, 210, 210, h.c)}${box(214, 92, 56, 210, sh)}${box(48, 88, 234, 16, h.t, 6)}
${repeat(2, (r) =>
    repeat(3, (c) => {
        const x = 80 + c * 64,
            y = 122 + r * 62;
        return (
            arch(x - 4, y - 4, 44, 50, h.t) +
            arch(x, y, 36, 46, (r * 3 + c + index) % 3 ? lit : INK) +
            ((r * 3 + c + index) % 5 == 1
                ? `<path d="M${x + 6} ${y + 46}q12-34 24 0z" fill="${INK}"/>`
                : "")
        );
    }),
)}
${box(130, 232, 70, 70, h.t, 6)}${box(138, 240, 54, 62, MANGO)}<path d="M150 302q14-50 30 0z" fill="${INK}"/><g>${box(138, 240, 27, 62, INK)}</g><g>${box(165, 240, 27, 62, "#6b1a3c")}</g>
${repeat(4, (i) => `<path d="M${76 + i * 12} 252h12v14a6 6 0 0 1-12 0zM${208 + i * 12} 252h12v14a6 6 0 0 1-12 0z" fill="${i % 2 ? WHITE : RED}"/>`)}${box(0, 300, 330, 30, INK)}`;
};

/** The host's hotel: one window for each room, four rooms to a floor. */
export const towerArt = (n) => {
    const f = Math.ceil(n / 4),
        y = 600 - f * 68;
    return `${circle(430, 150, 56, RED)}${palm(60, 700, 230)}${palm(476, 700, 170, "#13936f")}<g data-part="building">${dome(260, y - 12, 130, HOT_PINK, "#bf2c65")}${box(96, y, 328, 700 - y, PINK)}${box(344, y, 80, 700 - y, "#f0588f")}${box(82, y - 16, 356, 24, WHITE, 6)}${repeat(
        n,
        (i) => {
            const x = 120 + (i % 4) * 74,
                Y = y + 22 + ((i / 4) | 0) * 68;
            return (
                arch(x - 5, Y - 5, 58, 56, WHITE) +
                arch(x, Y, 48, 51, i % 3 ? MANGO : INK)
            );
        },
    )}${arch(214, 616, 92, 90, WHITE)}${arch(224, 626, 72, 80, INK)}${repeat(5, (i) => `<path d="M${108 + i * 18} 632h18v22a9 9 0 0 1-18 0zM${320 + i * 18} 632h18v22a9 9 0 0 1-18 0z" fill="${i % 2 ? WHITE : RED}"/>`)}</g>`;
};

/** A small hotel for the loading screen. Its CSS switches on the .sh-lamp windows. */
export const lampsArt = `${dome(150, 82, 74, HOT_PINK, "#bf2c65")}${box(50, 88, 200, 200, PINK)}${box(202, 88, 48, 200, "#f0588f")}${box(40, 78, 220, 16, WHITE, 5)}${repeat(
    8,
    (i) => {
        const x = 67 + (i % 4) * 44,
            y = 108 + ((i / 4) | 0) * 56;
        return (
            arch(x - 4, y - 4, 42, 44, WHITE) +
            arch(x, y, 34, 40, INK) +
            arch(x, y, 34, 40, MANGO, `class="sh-lamp" style="--n:${i}"`)
        );
    },
)}${arch(121, 220, 58, 68, WHITE)}${arch(128, 227, 44, 61, INK)}${box(20, 288, 260, 8, INK, 4)}`;
