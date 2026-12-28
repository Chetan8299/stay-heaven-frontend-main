const EVENTS_URL = `${import.meta.env.VITE_BACKEND_URL}/events`;
const MAX_RETRY_MS = 30_000;

const listeners = new Map(); // event name -> its listeners
let source;
let failures = 0;

function receive({ type, data }) {
    const payload = JSON.parse(data);
    for (const listener of [...listeners.get(type)]) listener(payload);
}

function connect() {
    source = new EventSource(EVENTS_URL, { withCredentials: true });
    source.onopen = () => {
        failures = 0;
    };
    source.onerror = () => {
        // The browser retries dropped connections, but gives up when the
        // server answers with an error, for example during a deploy.
        if (source.readyState !== EventSource.CLOSED) return;
        setTimeout(connect, Math.min(1000 * 2 ** failures, MAX_RETRY_MS));
        failures += 1;
    };
    for (const event of listeners.keys()) source.addEventListener(event, receive);
}

/** Calls listener with the data of each such event. Returns the unsubscriber. */
export function subscribe(event, listener) {
    if (!listeners.has(event)) {
        listeners.set(event, new Set());
        source?.addEventListener(event, receive);
    }
    if (!source) connect();
    listeners.get(event).add(listener);
    return () => listeners.get(event).delete(listener);
}
