import { MessageCircle } from "lucide-react";
import useChat from "@/features/chatbot/hooks/useChat";
import ChatPanel from "./ChatPanel";

const ChatWidget = () => {
    const {
        isLoggedIn,
        isOpen,
        isSending,
        draft,
        messages,
        text,
        setText,
        sendMessage,
        openChat,
        closeChat,
    } = useChat();

    if (!isLoggedIn) return null;

    if (!isOpen) {
        return (
            <button
                type="button"
                aria-label="Open chat"
                onClick={openChat}
                className="fixed bottom-6 right-6 z-40 rounded-full bg-emerald-600 p-4 text-white shadow-lg hover:bg-emerald-700"
            >
                <MessageCircle className="h-6 w-6" />
            </button>
        );
    }

    return (
        <ChatPanel
            messages={messages}
            isSending={isSending}
            draft={draft}
            text={text}
            setText={setText}
            sendMessage={sendMessage}
            onClose={closeChat}
        />
    );
};

export default ChatWidget;
