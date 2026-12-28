import { useEffect, useRef } from "react";
import socket from "@/shared/lib/socket";

/**
 * Runs handler whenever the server sends this event, while the component is
 * mounted. It only ever removes its own listener, so components can safely
 * listen to the same event.
 */
export default function useSocketEvent(event, handler) {
    const latestHandler = useRef(handler);

    useEffect(() => {
        latestHandler.current = handler;
    });

    useEffect(() => {
        const listener = (...args) => latestHandler.current(...args);
        socket.on(event, listener);
        return () => socket.off(event, listener);
    }, [event]);
}
