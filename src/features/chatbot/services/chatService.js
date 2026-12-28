import { post } from "@/shared/services/api";

/** Sends a message to the assistant and returns its reply. */
export const sendMessage = (message) => post("/chatbot/message", { message });
