import { postStream } from "@/shared/services/api";

/**
 * Sends a message to the assistant and returns its reply. While the reply is
 * being written, onProgress receives the text so far.
 */
export async function sendMessage(message, onProgress) {
    let text = "";
    let reply;
    await postStream("/chatbot/message", { message }, (event) => {
        if (event.type === "text") onProgress((text += event.text));
        else if (event.type === "restart") text = "";
        else if (event.type === "done") reply = event.reply;
        else if (event.type === "error") throw new Error(event.message);
    });
    if (reply === undefined) throw new Error("The reply was cut off");
    return reply;
}
