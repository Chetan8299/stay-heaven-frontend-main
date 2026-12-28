import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motionAllowed } from "@/features/home/lib/motion";

/** Bounces what find(element) returns, from the given state, when value changes. */
export default function usePop(value, from, find = (element) => element) {
    const ref = useRef(null);
    const shown = useRef(value);

    useEffect(() => {
        if (shown.current === value) return;
        shown.current = value;
        if (!motionAllowed()) return;
        const tween = gsap.from(find(ref.current), {
            duration: 0.6,
            ease: "elastic.out(1, 0.5)",
            ...from,
        });
        return () => tween.progress(1).kill();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    return ref;
}
