import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import createHeroCamera from "@/features/home/lib/heroCamera";
import useSiteMotion from "@/shared/hooks/useSiteMotion";
import { slideIn } from "@/shared/lib/scrollMotion";

function animateSections() {
    slideIn('[data-part="concierge"]', { yPercent: 22 }, "bottom bottom");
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

/** The home page's own animation, on top of what every page does. */
export default function useHomeMotion({ isLoading }) {
    const heroRef = useRef(null);
    const cameraRef = useRef(null);
    const { hash } = useLocation();

    useLayoutEffect(() => {
        const camera = createHeroCamera(heroRef.current);
        cameraRef.current = camera;
        camera.render(0);
        window.addEventListener("resize", camera.resize);
        return () => window.removeEventListener("resize", camera.resize);
    }, []);

    const motion = useSiteMotion({
        animate: (root) => {
            const moveCamera = ({ progress }) => cameraRef.current.render(progress);
            ScrollTrigger.create({
                trigger: heroRef.current,
                start: "top top",
                end: "bottom bottom",
                onUpdate: moveCamera,
                onRefresh: moveCamera,
            });
            animateSections();
            return followPointer(root);
        },
    });

    // Other pages link to sections, like /#stays. Those move until hotels load.
    const { scrollTo } = motion;
    useEffect(() => {
        if (!isLoading && hash) scrollTo(hash.slice(1));
    }, [isLoading, hash, scrollTo]);

    return { motion, heroRef };
}
