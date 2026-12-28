import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionAllowed } from "@/shared/lib/motion";
import { animatePage, startSmoothScroll } from "@/shared/lib/scrollMotion";

/**
 * Smooth scrolling and scroll animation for a page. Nothing depends on it: with
 * reduced motion the page is complete and still.
 *
 * animate(root) adds a page's own animations and may return a cleanup. Pass a
 * new contentKey when headings or sections appear later, to animate those too.
 */
export default function useSiteMotion({ animate, contentKey } = {}) {
    const rootRef = useRef(null);
    const lenisRef = useRef(null);
    const animateRef = useRef(animate);
    animateRef.current = animate;

    useLayoutEffect(() => {
        const root = rootRef.current;
        // A page that shows LoginNeeded instead has no root of its own.
        if (!root || !motionAllowed()) return;
        root.classList.add("sh-motion"); // makes the home page's hero tall enough
        const { lenis, stop } = startSmoothScroll();
        lenisRef.current = lenis;

        const context = gsap.context(() => {
            animatePage(root);
            return animateRef.current?.(root);
        }, root);

        // Hotels and fonts arrive late and move what is below them.
        let timer;
        const observer = new ResizeObserver(() => {
            clearTimeout(timer);
            timer = setTimeout(() => ScrollTrigger.refresh(), 200);
        });
        observer.observe(root);

        return () => {
            stop();
            clearTimeout(timer);
            observer.disconnect();
            context.revert();
            lenisRef.current = null;
        };
    }, [contentKey]);

    // The next page starts at its top, not where this one was left.
    useEffect(
        () => () => {
            document.body.style.overflow = "";
            window.scrollTo(0, 0);
        },
        [],
    );

    const scrollTo = useCallback((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        if (lenisRef.current) {
            lenisRef.current.scrollTo(section, { duration: 1.5, force: true });
        } else section.scrollIntoView();
    }, []);

    const holdScroll = useCallback((hold) => {
        if (hold) lenisRef.current?.stop();
        else lenisRef.current?.start();
        if (!lenisRef.current) document.body.style.overflow = hold ? "hidden" : "";
    }, []);

    return { rootRef, scrollTo, holdScroll };
}
