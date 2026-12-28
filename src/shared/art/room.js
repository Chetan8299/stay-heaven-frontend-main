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
    repeat,
} from "@/shared/art/shapes";

/** A guest asleep at night. Groups with data-f are the facilities. id must be unique on the page. */
export const roomArt = (
    id,
) => `<rect x="-400" y="-300" width="2000" height="1500" fill="#ffd45c"/>${repeat(16, (i) => `<path d="M${-60 + i * 90} 0v640" stroke="#ffc629" stroke-width="30"/>`)}
<rect x="-400" y="640" width="2000" height="600" fill="${RED}"/><rect x="-400" y="620" width="2000" height="26" fill="${WHITE}"/>
<ellipse cx="600" cy="790" rx="470" ry="76" fill="${HOT_PINK}"/><ellipse cx="600" cy="790" rx="400" ry="58" fill="${PINK}"/>
${arch(800, 110, 250, 380, WHITE)}${arch(820, 130, 210, 344, INK)}<g clip-path="url(#${id})">${circle(970, 220, 34, MANGO)}${circle(958, 212, 30, INK)}${repeat(8, (i) => circle(835 + ((i * 53) % 190), 170 + ((i * 37) % 130), 3, WHITE))}<path d="M820 400c30-60 60-20 80-50s70-20 130 20v110H820z" fill="#6b1a3c"/>
<g class="sh-fx" data-f="parking"><path d="M838 462c0-30 16-30 24-52 4-10 90-10 96 0 10 22 34 20 34 52z" fill="${SKY}"/><path d="M872 430l10-18h30v18zm48-18h26l12 18h-38z" fill="${INK}"/>${circle(868, 464, 14, WHITE)}${circle(962, 464, 14, WHITE)}</g></g><clipPath id="${id}">${arch(820, 130, 210, 344, INK)}</clipPath><path d="M925 130v344M820 300h210" stroke="${WHITE}" stroke-width="9"/><rect x="785" y="480" width="280" height="20" rx="8" fill="${WHITE}"/>
<path d="M330 640V360q0-90 130-90 40-60 140-60t140 60q130 0 130 90v280z" fill="${INK}"/><path d="M365 600V375q0-65 110-68 40-55 125-55t125 55q110 3 110 68v225z" fill="#6b1a3c"/>
<rect x="335" y="500" width="530" height="180" rx="40" fill="${WHITE}"/><rect x="420" y="430" width="170" height="100" rx="40" fill="${WHITE}"/><rect x="612" y="430" width="170" height="100" rx="40" fill="#ffe3ee"/>
<path d="M442 500q-14-86 60-88 72 2 58 88z" fill="${INK}"/><circle cx="501" cy="478" r="42" fill="#b86a3c"/><path d="M481 478q8 8 15 0m12 0q8 8 15 0M493 497q8 6 16 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
<path d="M335 560q60-54 265-40t265 30v150q0 30-30 30H365q-30 0-30-30z" fill="${HOT_PINK}"/><path d="M700 526q100 6 165 24v150q0 30-30 30H700z" fill="#bf2c65"/>${repeat(12, (i) => `<path transform="translate(${385 + (i % 6) * 82} ${600 + ((i / 6) | 0) * 70})" d="M0-14Q10-4 14 0 4 10 0 14-10 4-14 0-4-10 0-14z" fill="${MANGO}"/>`)}
<rect x="345" y="725" width="26" height="46" fill="${INK}"/><rect x="830" y="725" width="26" height="46" fill="${INK}"/>
<path d="M690 560c-10-34 6-50 14-34l10 12h20l10-12c10-14 22 6 14 34 40 6 62 20 60 34H680c-10-14-4-28 10-34z" fill="${INK}"/><path d="M806 588c40 4 46-26 28-38" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M706 556q5 5 10 0m14 0q5 5 10 0" fill="none" stroke="${MANGO}" stroke-width="3"/>
<rect x="180" y="560" width="110" height="190" rx="14" fill="${HOT_PINK}"/><rect x="235" y="560" width="55" height="190" rx="14" fill="#bf2c65"/><path d="M235 560v-70" stroke="${INK}" stroke-width="10"/><path d="M180 494l26-90h58l26 90z" fill="${WHITE}"/><path d="M235 494h55l-26-90h-29z" fill="#ffe08a"/>
<rect x="150" y="150" width="130" height="160" rx="8" fill="${INK}"/><rect x="164" y="164" width="102" height="132" fill="${SKY}"/><path d="M164 296v-36l34-44 30 34 38-30v76z" fill="${LEAF}"/>${circle(236, 196, 14, RED)}
<g font-family="Bagel Fat One" fill="${INK}" class="sh-bob"><text x="560" y="390" font-size="44">z</text><text x="592" y="350" font-size="58">z</text></g>
<g class="sh-fx" data-f="ac"><rect x="470" y="60" width="270" height="84" rx="20" fill="${WHITE}"/><path d="M490 120h230" stroke="${INK}" stroke-width="7"/><path d="M520 160q-14 16 0 32t0 32m85-64q-14 16 0 32t0 32m85-64q-14 16 0 32t0 32" fill="none" stroke="#4aa9cc" stroke-width="9" stroke-linecap="round"/></g>
<g class="sh-fx" data-f="wifi"><rect x="196" y="538" width="70" height="24" rx="8" fill="${WHITE}"/><path d="M205 540l-8-40" stroke="${WHITE}" stroke-width="6"/><path d="M300 480a50 50 0 0 1 0 50m22-68a80 80 0 0 1 0 86" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/></g>
<g class="sh-fx" data-f="breakfast"><path d="M500 806h250l-22 28H522z" fill="${WHITE}"/><ellipse cx="625" cy="806" rx="126" ry="18" fill="#ffe3ee"/><path d="M530 800q90-66 170-6z" fill="#e79a2c"/><path d="M560 792q60-40 110-6" fill="none" stroke="#a85a10" stroke-width="5"/><rect x="694" y="776" width="34" height="26" rx="6" fill="${LEAF}"/><path d="M704 766q-6-10 0-18m14 18q-6-10 0-18" stroke="${WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<g class="sh-fx" data-f="kitchen"><rect x="900" y="560" width="230" height="200" rx="14" fill="${LEAF}"/><rect x="1015" y="560" width="115" height="200" rx="14" fill="#085a44"/><rect x="885" y="545" width="260" height="24" rx="8" fill="${WHITE}"/><path d="M940 545q-6-66 50-66t50 66z" fill="${RED}"/><path d="M1036 500q34-4 40 26M960 486q30-44 60 0" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="960" cy="660" r="9" fill="${MANGO}"/><circle cx="1070" cy="660" r="9" fill="${MANGO}"/></g>
<g class="sh-fx" data-f="gym"><path d="M220 820h140" stroke="${WHITE}" stroke-width="16"/>${box(196, 780, 24, 80, INK, 8)}${box(172, 794, 20, 52, INK, 8)}${box(360, 780, 24, 80, INK, 8)}${box(388, 794, 20, 52, INK, 8)}</g>`;

/** The class that makes these facilities appear in the room. */
export const roomClass = (names) =>
    ["sh-room-art", ...names.map((name) => `has-${name}`)].join(" ");
