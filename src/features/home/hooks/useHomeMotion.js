import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import createHeroCamera from "@/features/home/lib/heroCamera";
import { motionAllowed } from "@/features/home/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const tilt = (i) => [-14, 9, -6, 16, -10][i % 5];

/** Eases elements into place while their section scrolls into view. */
function slideIn(selector, from, end = "top 45%") {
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

function animateSections() {
    slideIn("[data-grow]", { scale: 0.86, rotation: -3 }, "top 35%");
    slideIn("[data-slide]", { x: 260 });
    slideIn("[data-swing]", { rotation: 4, y: 80 });
    slideIn('[data-part="concierge"]', { yPercent: 22 }, "bottom bottom");
    slideIn("[data-rise]", { yPercent: 26 }, "bottom bottom");
    gsap.from("[data-names] button", {
        x: (i) => (i % 2 ? 70 : -70),
        ease: "none",
        scrollTrigger: {
            trigger: "[data-names]",
            start: "top bottom",
            end: "top 40%",
            scrub: true,
        },
    });
    gsap.to("[data-marquee]", {
        xPercent: -33.3,
        ease: "none",
        scrollTrigger: {
            trigger: ".sh-marquee",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
        },
    });
    // Each step shrinks back as the next one slides over it.
    gsap.utils.toArray("[data-step]").forEach((step, i, steps) => {
        if (i === steps.length - 1) return;
        gsap.to(step, {
            scale: 0.9 + i * 0.02,
            rotation: i % 2 ? 1.5 : -1.5,
            ease: "none",
            scrollTrigger: {
                trigger: steps[i + 1],
                start: "top bottom",
                end: "top 20%",
                scrub: true,
            },
        });
    });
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

/** The concierge looks at the pointer. Returns a function that stops it. */
function followPointer(root) {
    const concierge = root.querySelector('[data-part="concierge"]');
    const face = concierge.querySelector('[data-part="face"]');
    const eyes = concierge.querySelector('[data-part="eyes"]');
    gsap.set(face, { svgOrigin: "240 370" });
    const eyesX = gsap.quickTo(eyes, "x", { duration: 0.4 });
    const eyesY = gsap.quickTo(eyes, "y", { duration: 0.4 });
    const turn = gsap.quickTo(face, "rotation", { duration: 0.8 });
    const limit = gsap.utils.clamp(-1, 1);

    const look = (e) => {
        const box = concierge.getBoundingClientRect();
        const x = limit((2 * (e.clientX - box.left - box.width / 2)) / innerWidth);
        const y = limit((2 * (e.clientY - box.top - box.height / 2)) / innerHeight);
        eyesX(x * 10);
        eyesY(y * 9);
        turn(x * 5);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
}

/** Smooth scrolling. Returns the scroller and a function that stops it. */
function startSmoothScroll() {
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

/**
 * All of the home page's scroll animation. Nothing depends on it: with reduced
 * motion the page is complete and still.
 */
export default function useHomeMotion() {
    const rootRef = useRef(null);
    const heroRef = useRef(null);
    const lenisRef = useRef(null);

    useLayoutEffect(() => {
        const root = rootRef.current;
        const camera = createHeroCamera(heroRef.current);
        camera.render(0);
        window.addEventListener("resize", camera.resize);
        const cleanups = [() => window.removeEventListener("resize", camera.resize)];

        if (motionAllowed()) {
            root.classList.add("sh-motion"); // makes the hero tall enough to scroll
            const { lenis, stop } = startSmoothScroll();
            lenisRef.current = lenis;

            const context = gsap.context(() => {
                ScrollTrigger.create({
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    onUpdate: ({ progress }) => camera.render(progress),
                    onRefresh: ({ progress }) => camera.render(progress),
                });
                animateHeadings(root);
                animateSections();
            }, root);

            // Hotels and fonts arrive late and move what is below them.
            let timer;
            const observer = new ResizeObserver(() => {
                clearTimeout(timer);
                timer = setTimeout(() => ScrollTrigger.refresh(), 200);
            });
            observer.observe(root);

            cleanups.push(followPointer(root), stop, () => {
                clearTimeout(timer);
                observer.disconnect();
                context.revert();
                lenisRef.current = null;
            });
        }
        return () => cleanups.forEach((cleanup) => cleanup());
    }, []);

    // The next page starts at its top, not where this one was left.
    useEffect(() => () => window.scrollTo(0, 0), []);

    const scrollTo = useCallback((id) => {
        const section = document.getElementById(id);
        if (lenisRef.current) {
            lenisRef.current.scrollTo(section, { duration: 1.5, force: true });
        } else section.scrollIntoView();
    }, []);

    const holdScroll = useCallback((hold) => {
        if (hold) lenisRef.current?.stop();
        else lenisRef.current?.start();
    }, []);

    return { rootRef, heroRef, scrollTo, holdScroll };
}
