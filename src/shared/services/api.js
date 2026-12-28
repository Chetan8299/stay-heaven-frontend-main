import axios from "./axios";

const withCredentials = { withCredentials: true };

/** Calls the backend as the logged-in user and returns the response's data. */
export const get = async (url) => (await axios.get(url, withCredentials)).data.data;

export const post = async (url, body = {}) =>
    (await axios.post(url, body, withCredentials)).data.data;
