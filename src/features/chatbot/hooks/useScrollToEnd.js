import { useEffect, useRef } from "react";

/** Returns a ref for the end of a list, kept in view as the list changes. */
export default function useScrollToEnd(...changes) {
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ block: "nearest" });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, changes);

    return endRef;
}
