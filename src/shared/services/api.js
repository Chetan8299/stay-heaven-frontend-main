import axios from "./axios";

const withCredentials = { withCredentials: true };

/** Calls the backend as the logged-in user and returns the response's data. */
export const get = async (url) => (await axios.get(url, withCredentials)).data.data;

export const post = async (url, body = {}) =>
    (await axios.post(url, body, withCredentials)).data.data;

/** Like post, for a streamed response: calls onEvent with each event. */
export async function postStream(url, body, onEvent) {
    const response = await fetch(axios.defaults.baseURL + url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!response.ok) {
        // The same shape as an axios error, which useHandleErr understands.
        const data = await response.json().catch(() => ({}));
        throw Object.assign(new Error(data.message ?? "Request failed"), {
            response: { status: response.status, data },
        });
    }

    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = "";
    for (;;) {
        const { done, value } = await reader.read();
        if (done) return;
        const events = (buffer + value).split("\n\n");
        buffer = events.pop(); // not complete yet
        for (const event of events) onEvent(JSON.parse(event.slice("data: ".length)));
    }
}
