import { gsap } from "gsap";
import { DARK_PANE } from "@/features/home/art/hero";
import { INK, MANGO } from "@/features/home/art/shapes";

const LAST_ROOM = { x: 1100, y: 343, width: 116, height: 86 }; // the window we enter
const HOTEL_X = 1100;
const GROUND_BOTTOM = 900;

const clamp = gsap.utils.clamp(0, 1);
const smooth = (t) => t * t * (3 - 2 * t);
const skyColor = gsap.utils.interpolate([MANGO, "#ff8a5c", "#c23a6e", INK]);
const farColor = gsap.utils.interpolate("#ffae1f", "#5a1433");
const nearColor = gsap.utils.interpolate("#ff8f2e", "#4a0f2a");

/**
 * Draws the opening scene at any point of the scroll, from 0 (day, the street)
 * to 1 (night, inside the room). root is the hero element.
 */
export default function createHeroCamera(root) {
    const part = (name) => root.querySelector(`[data-part="${name}"]`);
    const scene = part("scene");
    const panes = [...root.querySelectorAll("[data-pane]")];
    const set = (name, attributes) => {
        const element = part(name);
        for (const key in attributes) element.setAttribute(key, attributes[key]);
    };
    const fade = (name, opacity, transform = "") => {
        Object.assign(part(name).style, {
            opacity,
            transform,
            visibility: opacity ? "" : "hidden",
        });
    };
    let last = 0;

    /** Zooms from the whole street to the window, at an even speed. */
    const zoom = (t) => {
        const aspect = scene.clientWidth / scene.clientHeight || 1.6;
        const isWide = aspect > 1.25 && window.innerWidth > 900;
        const startHeight = isWide ? 900 : aspect > 0.62 ? 1520 : 1330;
        const startWidth = startHeight * aspect;
        const startX = HOTEL_X + startWidth * (isWide ? -0.2 : 0);
        const startY = GROUND_BOTTOM - startHeight / 2;
        const endWidth = Math.min(LAST_ROOM.width, LAST_ROOM.height * aspect);

        const width = startWidth * Math.pow(endWidth / startWidth, t);
        const height = width / aspect;
        const left = (width - endWidth) / (startWidth - endWidth);
        const x = LAST_ROOM.x + (startX - LAST_ROOM.x) * left;
        const y = LAST_ROOM.y + (startY - LAST_ROOM.y) * left;
        scene.setAttribute(
            "viewBox",
            `${x - width / 2} ${y - height / 2} ${width} ${height}`,
        );
    };

    const render = (progress) => {
        last = progress;
        const night = clamp(progress / 0.42);
        zoom(smooth(clamp((progress - 0.3) / 0.62)));

        set("skyr", { fill: skyColor(night) });
        set("moonc", { fill: skyColor(night) });
        set("s1", { fill: farColor(night) });
        set("s2", { fill: nearColor(night) });
        set("sun", { transform: `translate(${night * -60} ${night * 720})` });
        set("moon", { transform: `translate(0 ${(1 - night) * -1100})` });
        set("stars", { opacity: clamp(night * 2 - 1) });
        set("night", { opacity: night * 0.5 });
        set("far", { opacity: 1 - night * 0.8 });
        set("rick", { transform: `translate(${560 + progress * 1500} 800)` });
        panes.forEach((pane, i) => {
            const turnsOnAt = 0.25 + (((i * 7) % panes.length) / panes.length) * 0.6;
            pane.setAttribute("fill", night > turnsOnAt ? MANGO : DARK_PANE);
        });

        const intro = clamp(1 - progress / 0.13);
        fade("copy", intro, `translateY(${progress * -400}px)`);
        fade("sticker", intro);
        const arrived = clamp((progress - 0.86) / 0.1);
        fade(
            "inside",
            arrived,
            `translateY(${(1 - arrived) * 80}px) rotate(${(1 - arrived) * -6}deg)`,
        );
    };

    return { render, resize: () => render(last) };
}
