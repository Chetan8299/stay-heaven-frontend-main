import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const tilt = (i) => [-14, 9, -6, 16, -10][i % 5];

/** Eases elements into place while their section scrolls into view. */
export function slideIn(selector, from, end = "top 45%") {
    for (const element of gsap.utils.toArray(selector)) {
        gsap.from(element, {
            ...from,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top bottom", end, scrub: true },
        });
    }
}

function animateHeadings(root) {
    const bounce = {
        yPercent: 80,
        scaleY: 0.3,
        rotation: tilt,
        duration: 1.1,
        stagger: 0.022,
        ease: "elastic.out(1, 0.6)",
    };
    for (const heading of root.querySelectorAll("[data-pop]")) {
        gsap.from(heading.querySelectorAll(".sh-letter"), {
            ...bounce,
            scrollTrigger: { trigger: heading, start: "top 88%" },
        });
    }
}

function animateWordmark() {
    gsap.from("[data-wordmark] .sh-letter", {
        yPercent: (i) => 30 + i * 9,
        rotation: tilt,
        ease: "none",
        scrollTrigger: {
            trigger: ".sh-footer",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.5,
        },
    });
}

/** What every page animates: headings, the footer and elements marked data-*. */
export function animatePage(root) {
    animateHeadings(root);
    slideIn("[data-grow]", { scale: 0.86, rotation: -3 }, "top 35%");
    slideIn("[data-slide]", { x: 260 });
    slideIn("[data-swing]", { rotation: 4, y: 80 });
    slideIn("[data-rise]", { yPercent: 26 }, "bottom bottom");
    if (root.querySelector("[data-wordmark]")) animateWordmark();
}

/** Smooth scrolling. Returns the scroller and a function that stops it. */
export function startSmoothScroll() {
    const lenis = new Lenis({ lerp: 0.095 });
    const tick = (time) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return {
        lenis,
        stop: () => {
            gsap.ticker.remove(tick);
            gsap.ticker.lagSmoothing(500, 33);
            lenis.destroy();
        },
    };
}
