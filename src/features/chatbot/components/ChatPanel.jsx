import { Send, X } from "lucide-react";
import useScrollToEnd from "@/features/chatbot/hooks/useScrollToEnd";
import ChatMessage from "./ChatMessage";

const ChatPanel = ({
    messages,
    isSending,
    draft,
    text,
    setText,
    sendMessage,
    onClose,
}) => {
    const endRef = useScrollToEnd(messages, isSending, draft);

    return (
        <section
            aria-label="Stay Heaven assistant"
            className="fixed bottom-4 right-4 z-40 flex h-[32rem] max-h-[80vh] w-[22rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl bg-white font-normal shadow-2xl"
        >
            <header className="flex items-center justify-between bg-[#3b0a20] px-4 py-3 text-white">
                <h2 className="text-lg font-semibold">Stay Heaven assistant</h2>
                <button type="button" aria-label="Close chat" onClick={onClose}>
                    <X className="h-5 w-5" />
                </button>
            </header>
            <div
                aria-live="polite"
                data-lenis-prevent // scrolls by itself, not with the home page
                className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4"
            >
                {messages.map((message, index) => (
                    <ChatMessage key={index} message={message} />
                ))}
                {/* Screen readers announce the finished message, not each piece. */}
                {draft && (
                    <div aria-hidden="true">
                        <ChatMessage message={{ from: "bot", text: draft }} />
                    </div>
                )}
                {isSending && !draft && <p className="text-sm text-gray-500">Typing...</p>}
                <div ref={endRef} />
            </div>
            <form onSubmit={sendMessage} className="flex gap-2 border-t p-3">
                <input
                    type="text"
                    aria-label="Message"
                    placeholder="Type a message"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="min-w-0 flex-1 rounded-md border bg-white px-3 py-2 text-sm text-gray-800"
                />
                <button
                    type="submit"
                    aria-label="Send"
                    disabled={isSending || !text.trim()}
                    className="rounded-md bg-[#3b0a20] px-3 text-white hover:bg-[#6b1a3c] disabled:opacity-50"
                >
                    <Send className="h-4 w-4" />
                </button>
            </form>
        </section>
    );
};

export default ChatPanel;
