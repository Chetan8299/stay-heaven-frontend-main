import { useDispatch, useSelector } from "react-redux";
import * as chatService from "@/features/chatbot/services/chatService";
import openCheckout from "@/features/bookings/lib/openCheckout";
import toCheckout from "@/features/chatbot/lib/toCheckout";
import {
    addMessage,
    setDraft,
    setOpen,
    setSending,
    setText,
} from "@/features/chatbot/state/chatSlice";
import useAction from "@/shared/hooks/useAction";
import useLiveEvent from "@/shared/hooks/useLiveEvent";

export default function useChat() {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);
    const { isOpen, isSending, text, draft, messages } = useSelector(
        (state) => state.chat,
    );
    const dispatch = useDispatch();
    const run = useAction();

    const say = (from, message) => dispatch(addMessage({ from, text: message }));

    // The server sends this only to the user who confirmed the booking. The
    // tab where they are chatting opens the payment, not every open tab.
    useLiveEvent("call_from_chatbot", async (booking) => {
        if (!isOpen) return;
        const opened = await run(() => openCheckout({ user, ...toCheckout(booking) }));
        if (!opened) {
            say("bot", "I couldn't open the payment window. Please try booking again.");
        }
    });

    const sendMessage = async (e) => {
        e.preventDefault();
        const message = text.trim();
        if (!message || isSending) return;
        say("user", message);
        dispatch(setText(""));
        dispatch(setSending(true));
        const showDraft = (draftText) => dispatch(setDraft(draftText));
        const replied = await run(async () =>
            say("bot", await chatService.sendMessage(message, showDraft)),
        );
        if (!replied) say("bot", "Sorry, I couldn't reply just now. Please try again.");
        dispatch(setSending(false));
    };

    return {
        isLoggedIn,
        isOpen,
        isSending,
        draft,
        messages,
        text,
        setText: (value) => dispatch(setText(value)),
        sendMessage,
        openChat: () => dispatch(setOpen(true)),
        closeChat: () => dispatch(setOpen(false)),
    };
}
