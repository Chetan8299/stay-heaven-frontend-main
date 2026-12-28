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

const water = (y, f) =>
    box(0, y, 400, 400 - y, f) +
    repeat(
        6,
        (i) =>
            `<path d="M${20 + ((i * 71) % 330)} ${y + 24 + (i % 3) * 28}q14-9 28 0t28 0" fill="none" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>`,
    );
/** Each city's poster and the colour its section turns. */
export const cityPosters = {
    Mumbai: {
        color: PINK,
        art:
            box(0, 0, 400, 400, MANGO) +
            circle(310, 90, 44, RED) +
            water(310, "#1f7fa8") +
            box(60, 150, 280, 166, "#d9772b") +
            box(290, 150, 50, 166, "#b75a17") +
            box(48, 138, 304, 18, "#8c3a10", 4) +
            arch(160, 186, 80, 130, INK) +
            arch(86, 216, 44, 100, "#8c3a10") +
            arch(270, 216, 44, 100, "#8c3a10") +
            [82, 142, 258, 318]
                .map(
                    (x) =>
                        box(x - 14, 104, 28, 40, "#d9772b") +
                        dome(x, 106, 38, "#ffe08a", "#f29b12"),
                )
                .join(""),
    },
    Delhi: {
        color: "#ff9d5c",
        art:
            box(0, 0, 400, 400, SKY) +
            cloud(40, 110, 0.9) +
            box(0, 330, 400, 70, LEAF) +
            `<path d="M90 336V120h220v216h-62V218a48 48 0 0 0-96 0v118z" fill="#d9772b"/><path d="M270 336V120h40v216z" fill="#b75a17"/>` +
            box(78, 106, 244, 20, "#8c3a10", 4) +
            box(112, 82, 176, 26, "#d9772b") +
            box(140, 64, 120, 20, "#b75a17") +
            circle(200, 300, 12, RED) +
            box(192, 308, 16, 28, INK) +
            circle(56, 322, 30, "#13936f") +
            circle(350, 318, 36, "#13936f"),
    },
    Bengaluru: {
        color: "#8fd9b6",
        art:
            box(0, 0, 400, 400, "#ffd9e6") +
            circle(90, 90, 36, MANGO) +
            box(60, 180, 280, 150, WHITE) +
            box(290, 180, 50, 150, "#ffe3ee") +
            repeat(8, (i) => box(74 + i * 34, 206, 14, 124, "#d9a3b8")) +
            box(44, 166, 312, 20, HOT_PINK, 4) +
            box(130, 124, 140, 44, WHITE) +
            box(118, 114, 164, 14, HOT_PINK, 4) +
            dome(200, 116, 84, "#e6b8c8", "#d9a3b8") +
            box(0, 328, 400, 72, LEAF) +
            repeat(
                3,
                (i) =>
                    `<path d="M${40 + i * 150} 340c-20-40 0-74 30-70s40 40 14 70z" fill="#9a5bd0"/>`,
            ),
    },
    Hyderabad: {
        color: MANGO,
        art:
            box(0, 0, 400, 400, HOT_PINK) +
            circle(80, 86, 34, MANGO) +
            [96, 304]
                .map(
                    (x) =>
                        box(x - 17, 96, 34, 244, "#ffe0a3") +
                        box(x - 24, 150, 48, 12, "#e0a840") +
                        box(x - 24, 224, 48, 12, "#e0a840") +
                        dome(x, 98, 46, "#ffe0a3", "#e0a840"),
                )
                .join("") +
            box(110, 210, 180, 130, "#ffe0a3") +
            arch(150, 238, 100, 102, INK) +
            box(104, 196, 192, 18, "#e0a840") +
            repeat(6, (i) => arch(116 + i * 29, 162, 22, 36, "#ffe0a3")) +
            box(0, 336, 400, 64, INK) +
            repeat(
                5,
                (i) =>
                    `<path d="M${10 + i * 80} 336l30-26 30 26z" fill="${i % 2 ? SKY : RED}"/>`,
            ),
    },
    Ahmedabad: {
        color: "#ffb08a",
        art:
            box(0, 0, 400, 400, SKY) +
            [
                [70, 80, RED, 20],
                [300, 60, MANGO, -20],
                [330, 180, PINK, 12],
                [180, 56, HOT_PINK, -8],
            ]
                .map(
                    ([x, y, f, a]) =>
                        `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-32 26 0 0 32-26 0z" fill="${f}"/><path d="M0-32 26 0H-26z" fill="${INK}" opacity=".25"/><path d="M0 32q-14 30 6 60" stroke="${INK}" stroke-width="3" fill="none"/></g>`,
                )
                .join("") +
            `<path d="M60 400V230a140 130 0 0 1 280 0v170z" fill="#d98a3d"/><path d="M84 400V232a116 108 0 0 1 232 0v168z" fill="${INK}"/><g fill="none" stroke="#ffcf87" stroke-width="10" stroke-linecap="round"><path d="M200 400V210M200 330q-60-10-74-80M200 330q60-10 74-80M200 280q-44-16-44-70 0-30 24-40M200 280q44-16 44-70 0-30-24-40M126 330q30 4 74 50M274 330q-30 4-74 50"/></g>` +
            [
                [126, 250],
                [274, 250],
                [156, 200],
                [244, 200],
                [180, 168],
                [220, 168],
                [126, 330],
                [274, 330],
                [200, 205],
            ]
                .map(([x, y]) => circle(x, y, 15, "#ffcf87"))
                .join(""),
    },
    Chandigarh: {
        color: "#c9d6dd",
        art:
            box(0, 0, 400, 400, MANGO) +
            cloud(250, 100, 0.8) +
            box(0, 320, 400, 80, LEAF) +
            box(186, 240, 28, 90, "#8a97a0") +
            `<g transform="rotate(-8 200 180)"><path d="M112 236c-10-50-44-60-34-86 12-20 34 0 46 22V84c0-26 30-26 32 0l4 60 6-84c4-26 32-24 32 0l2 84 12-72c6-24 32-18 30 4l-6 82 18-36c12-22 38-10 30 12l-34 90c-10 24-34 30-60 30-34 0-68 0-78-18z" fill="${WHITE}"/><path d="M250 158l18-36c12-22 38-10 30 12l-34 90c-10 24-34 30-60 30 40-26 40-60 46-96z" fill="#cfd8de"/></g>` +
            circle(60, 322, 34, "#13936f") +
            circle(346, 326, 40, "#13936f"),
    },
    Chennai: {
        color: SKY,
        art:
            box(0, 0, 400, 400, PINK) +
            circle(70, 80, 34, MANGO) +
            water(330, "#1f7fa8") +
            box(0, 322, 400, 14, "#ffe08a") +
            repeat(
                6,
                (i) =>
                    box(
                        96 + i * 17,
                        274 - i * 42,
                        208 - i * 34,
                        46,
                        [RED, MANGO, LEAF, HOT_PINK, SKY, MANGO][i],
                        6,
                    ) +
                    repeat(5 - (i >> 1), (k) =>
                        arch(
                            110 + i * 17 + k * ((180 - i * 34) / (5 - (i >> 1))),
                            282 - i * 42,
                            14,
                            30,
                            i == 1 || i == 5 ? INK : WHITE,
                        ),
                    ),
            ) +
            `<path d="M166 66q34-40 68 0z" fill="${MANGO}"/>` +
            arch(178, 272, 44, 56, INK),
    },
    Pune: {
        color: "#ffa9a0",
        art:
            box(0, 0, 400, 400, "#d5f1fb") +
            circle(320, 80, 36, RED) +
            `<path d="M0 330l90-120 70 70 90-130 150 180z" fill="#13936f"/>` +
            box(40, 200, 320, 150, "#a8552b") +
            box(110, 180, 180, 170, "#c56a37") +
            repeat(9, (i) => box(44 + i * 36, 184, 22, 22, "#a8552b", 3)) +
            [96, 304]
                .map(
                    (x) =>
                        `<path d="M${x - 34} 350V170h68v180z" fill="#c56a37"/><path d="M${x + 8} 350V170h26v180z" fill="#8c3a10"/>` +
                        repeat(3, (i) =>
                            box(x - 34 + i * 25, 156, 18, 18, "#c56a37", 3),
                        ),
                )
                .join("") +
            arch(152, 220, 96, 130, "#8c3a10") +
            arch(164, 234, 72, 116, INK) +
            repeat(9, (i) =>
                circle(178 + (i % 3) * 22, 270 + ((i / 3) | 0) * 24, 4, MANGO),
            ) +
            `<path d="M200 156V92l46 16-46 18" fill="#ff8f2e" stroke="${INK}" stroke-width="5"/>` +
            box(0, 346, 400, 54, LEAF),
    },
    Kolkata: {
        color: "#ffd45c",
        art:
            box(0, 0, 400, 400, "#ff9d7a") +
            circle(200, 130, 60, MANGO) +
            water(300, "#1f7fa8") +
            `<g fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"><path d="M-10 236 100 110 200 196 300 110 410 236M100 110v200M300 110v200M-10 262h420"/><path d="M30 262l20-70 24 70 26-110 24 110 24-88 26 88 26-66 26 66 26-88 24 88 24-110 26 110 24-70 20 70" stroke-width="5"/></g>` +
            `<g transform="translate(140 206)">${box(0, 0, 120, 50, RED, 10)}${box(0, 26, 120, 8, MANGO)}${repeat(4, (i) => box(10 + i * 27, 8, 18, 16, SKY, 3))}</g>` +
            `<path d="M130 336h150q-14 32-40 32h-74q-26 0-36-32z" fill="${INK}"/><path d="M196 336v-44q30 6 34 44z" fill="${WHITE}"/>`,
    },
    Kochi: {
        color: "#7fd3c0",
        art:
            box(0, 0, 400, 400, MANGO) +
            circle(300, 110, 50, RED) +
            water(270, "#0f8a86") +
            palm(56, 280, 190) +
            palm(20, 280, 130, "#13936f") +
            `<g stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M330 330 230 120M330 330l60-110M230 120l-70 60M230 120l70 70M230 120l-10 90"/></g><path d="M156 180q30 74 148 12-20 80-80 82-62-8-68-94z" fill="${WHITE}" opacity=".75"/>` +
            `<path d="M70 320h200q-20 34-54 34h-92q-34 0-54-34z" fill="#8c3a10"/><path d="M104 320q10-60 66-60t62 60z" fill="#d98a3d"/><path d="M190 262q36 10 42 58h-34z" fill="#b75a17"/>` +
            arch(150, 288, 32, 32, INK),
    },
};
