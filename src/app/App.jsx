import { Outlet } from "react-router-dom";
import ChatWidget from "@/features/chatbot/components/ChatWidget";

const App = () => (
    <>
        <Outlet />
        <ChatWidget />
    </>
);

export default App;
