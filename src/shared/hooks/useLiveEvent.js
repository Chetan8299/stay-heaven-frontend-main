import { useEffect, useRef } from "react";
import { subscribe } from "@/shared/services/liveEvents";

/**
 * Runs handler whenever the server sends this event, while the component is
 * mounted. It only ever removes its own listener, so components can safely
 * listen to the same event.
 */
export default function useLiveEvent(event, handler) {
    const latestHandler = useRef(handler);

    useEffect(() => {
        latestHandler.current = handler;
    });

    useEffect(() => {
        const unsubscribe = subscribe(event, (data) => latestHandler.current(data));
        return () => {
            unsubscribe();
        };
    }, [event]);
}
