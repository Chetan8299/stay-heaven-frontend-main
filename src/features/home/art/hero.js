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
import { roomArt } from "@/shared/art/room";

/** The hotel street in the opening. heroCamera moves the parts named by data-part. */
export const DARK_PANE = "#6b1a3c";
const windows = [];
const win = (x, y, w = 44, h = 72) => {
    windows.push([x, y, w, h]);
    return (
        arch(x - 7, y - 7, w + 14, h + 12, WHITE) +
        box(x - 12, y + h + 2, w + 24, 9, HOT_PINK, 4)
    );
};
const rickshaw = `<g data-part="rick" transform="translate(560 800)"><path d="M-10 -14v-66q4-52 60-52h78q26 0 40 52l12 66z" fill="${LEAF}"/><path d="M-10-76q4-56 60-56h78q24 0 36 44z" fill="${MANGO}"/><path d="M118-118h12q16 4 24 46h-36z" fill="${SKY}"/><path d="M26-114h72v58H26z" fill="${INK}"/>${circle(62, -82, 15, "#b86a3c")}<path d="M44-56q18-22 36 0z" fill="${PINK}"/><path d="M-10-30h186" stroke="${WHITE}" stroke-width="6"/>${circle(24, -10, 20, INK)}${circle(24, -10, 8, WHITE)}${circle(150, -10, 20, INK)}${circle(150, -10, 8, WHITE)}</g>`;
const LEFT = -3000,
    WIDTH = 8000;
export const heroArt = `<rect data-part="skyr" x="${LEFT}" y="-3000" width="${WIDTH}" height="4400" fill="${MANGO}"/>
<g data-part="stars" opacity="0">${repeat(70, (i) => circle(-300 + ((i * 317) % 2300), -480 + ((i * 211) % 900), 1.6 + (i % 3), WHITE))}</g>
<g data-part="sun"><g class="sh-sun">${repeat(16, (i) => `<path transform="translate(960 185) rotate(${i * 22.5})" d="M-13-128 0-170 13-128z" fill="${RED}"/>`)}<circle cx="960" cy="185" r="114" fill="${RED}"/></g></g>
<g data-part="moon" transform="translate(0 -1100)"><circle cx="1450" cy="150" r="58" fill="${MANGO}"/><circle cx="1432" cy="134" r="52" fill="${INK}" data-part="moonc"/></g>
<g data-part="far"><g class="sh-bob">${cloud(1330, 250, 1.1)}${cloud(1500, 420, 0.7)}</g></g>
<g data-part="s1" fill="#ffae1f"><path d="M${LEFT} 800v-170h2900v-60h60v-90h70v90h50v-40h110v90h80v-150q40-70 80 0v150h90v-70h120v110h60v-190h90v190h50v-90q60-80 120 0v90h1100v-120h80v-60h110v110h70v-190q45-70 90 0v190h100v-60h2700v240z"/></g>
<g data-part="s2" fill="#ff8f2e"><path d="M${LEFT} 800v-90h3000v-50h110v-50h60v70h100v-90q50-70 100 0v80h140v-40h100v60h1000v-90h90v-50h80v90h100v-40h90v60h3000v140z"/></g>
<rect x="${LEFT}" y="796" width="${WIDTH}" height="700" fill="#7a1b3a"/><rect x="${LEFT}" y="796" width="${WIDTH}" height="16" fill="${WHITE}"/>${repeat(40, (i) => box(-1500 + i * 110, 852, 56, 9, MANGO, 4))}
${palm(770, 800, 250)}${palm(1430, 800, 300)}${palm(1500, 800, 190, "#13936f")}
<path d="M840 800V340h520v460z" fill="${PINK}"/><path d="M1210 800V340h150v460z" fill="#f0588f"/>
<path d="M828 322h544v26H828z" fill="${WHITE}"/>${repeat(13, (i) => `<path d="M${832 + i * 41.5} 322a18 18 0 0 1 37 0z" fill="${HOT_PINK}"/>`)}
${[886, 1314].map((x) => `<path d="M${x - 36} 306v-56h9v56zm63 0v-56h9v56zm-32 0v-56h9v56z" fill="${WHITE}"/>${box(x - 44, 240, 88, 13, HOT_PINK, 5)}${dome(x, 240, 78, SKY, "#6fc0de")}`).join("")}
<path d="M1000 800V240h200v560z" fill="#ff95bd"/><path d="M1160 800V240h40v560z" fill="#f0588f"/><path d="M986 226h228v22H986z" fill="${WHITE}"/>${repeat(6, (i) => `<path d="M${991 + i * 36.5} 226a16 16 0 0 1 33 0z" fill="${HOT_PINK}"/>`)}${dome(1100, 210, 146, SKY, "#6fc0de")}
${repeat(3, (r) => [866, 932, 1230, 1296].map((x) => win(x, 390 + r * 112)).join(""))}${win(1040, 520)}${win(1116, 520)}
<path d="M1028 286h144v112h-144z" fill="${WHITE}"/><path d="M1020 396h160v14h-160z" fill="${HOT_PINK}"/>
${box(1004, 432, 192, 50, INK, 14)}<text x="1100" y="467" text-anchor="middle" font-family="Bagel Fat One" font-size="33" fill="${MANGO}">stayheaven</text>
${arch(1048, 640, 104, 160, WHITE)}${arch(1058, 652, 84, 148, INK)}
${[
    [848, 130],
    [1218, 130],
]
    .map(([x, w]) =>
        repeat(
            5,
            (i) =>
                `<path d="M${x + (i * w) / 5} 716h${w / 5}l${(i - 2) * 2} 30a13 13 0 0 1-${w / 5} 0z" fill="${i % 2 ? WHITE : RED}"/>`,
        ),
    )
    .join("")}
<g transform="translate(1176 800)"><path d="M-14 0v-56q14-20 28 0V0z" fill="${RED}"/>${circle(0, -78, 14, "#b86a3c")}<path d="M-15-82q15-26 30 0z" fill="${MANGO}"/><path d="M-12-50-28-88" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g>
${palm(990, 802, 64)}
<rect data-part="night" x="${LEFT}" y="-3000" width="${WIDTH}" height="5000" fill="#2a0620" opacity="0"/>
<g data-part="lit">${windows.map(([x, y, w, h], i) => arch(x, y, w, h, DARK_PANE, "data-pane") + (i % 4 == 1 ? `<g opacity=".9">${circle(x + w / 2, y + 38, 9, INK)}<path d="M${x + w / 2 - 15} ${y + h}q15-42 30 0z" fill="${INK}"/></g>` : `<path d="M${x + w / 2} ${y + 4}v${h - 4}" stroke="${WHITE}" stroke-width="3"/>`)).join("")}${arch(1070, 676, 60, 124, DARK_PANE, "data-pane")}</g>
<svg x="1040" y="298" width="120" height="90" viewBox="0 0 1200 900">${roomArt("hero-room")}</svg>
${rickshaw}`;
