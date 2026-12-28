const ChatMessage = ({ message }) => (
    <p
        className={`w-fit max-w-[85%] select-text whitespace-pre-wrap break-words rounded-lg px-3 py-2 text-sm ${
            message.from === "user"
                ? "ml-auto bg-[#3b0a20] text-white"
                : "bg-white text-gray-800 shadow"
        }`}
    >
        {message.text}
    </p>
);

export default ChatMessage;
