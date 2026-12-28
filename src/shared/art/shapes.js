/**
 * The palette and the shapes the illustrations are built from. Each function
 * returns SVG markup for the Art component. The markup is only ever made from
 * constants in this folder: never pass it text from users or the backend.
 */
export const MANGO = "#ffc629";
export const PINK = "#ff7bac";
export const HOT_PINK = "#e8407f";
export const INK = "#3b0a20";
export const RED = "#d9300f";
export const SKY = "#a9dff3";
export const LEAF = "#0c7a5c";
export const WHITE = "#fff9fb";

/** Joins the markup from make(0) to make(count - 1). */
export const repeat = (count, make) =>
    Array.from({ length: count }, (_, i) => make(i)).join("");

export const arch = (x, y, w, h, f, c = "") =>
    `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${f}" ${c}/>`;
export const box = (x, y, w, h, f, r = 0, c = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}" ${c}/>`;
export const circle = (x, y, r, f, c = "") =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${c}/>`;
export const dome = (x, y, w, f, sh) => {
    const h = w * 0.82,
        k = w / 2;
    return `<path d="M${x - k * 0.8} ${y}C${x - k * 1.35} ${y - h * 0.55} ${x - k * 0.45} ${y - h * 0.8} ${x} ${y - h * 1.2}C${x + k * 0.45} ${y - h * 0.8} ${x + k * 1.35} ${y - h * 0.55} ${x + k * 0.8} ${y}z" fill="${f}"/><path d="M${x + k * 0.15} ${y}C${x + k * 0.75} ${y - h * 0.5} ${x + k * 0.3} ${y - h * 0.85} ${x} ${y - h * 1.2}C${x + k * 0.45} ${y - h * 0.8} ${x + k * 1.35} ${y - h * 0.55} ${x + k * 0.8} ${y}z" fill="${sh}"/><path d="M${x} ${y - h * 1.15}v${-h * 0.3}" stroke="${INK}" stroke-width="${w * 0.045}"/>${circle(x, y - h * 1.5, w * 0.06, INK)}`;
};
export const palm = (x, y, h, f = LEAF) =>
    `<g transform="translate(${x} ${y})"><path d="M-6 0C0 ${-h * 0.4} -2 ${-h * 0.7} 10 ${-h}l9 2C8 ${-h * 0.7} 12 ${-h * 0.3} 9 0z" fill="#8c2a2a"/><g transform="translate(14 ${-h})" fill="${f}">${[-165, -130, -60, -20, 15, -95].map((a, i) => `<path transform="rotate(${a})" d="M0 0C25 -26 70 -22 ${h * 0.42} 14 60 4 28 10 0 0z" ${i % 2 ? 'opacity=".8"' : ""}/>`).join("")}</g></g>`;
export const cloud = (x, y, s, f = WHITE) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0a26 26 0 0 1 4-52 44 44 0 0 1 82-14 34 34 0 0 1 54 20 24 24 0 0 1 4 46z" fill="${f}"/>`;
