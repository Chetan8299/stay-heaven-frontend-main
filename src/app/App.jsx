import { Outlet, useLocation } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import ChatWidget from "@/features/chatbot/components/ChatWidget";
import Footer from "@/shared/components/Footer";
import Navbar from "@/shared/components/Navbar";
import GlobalStyles from "./GlobalStyles";

const App = () => {
    const area = useLocation().pathname.split("/")[1];
    // The admin and seller areas have their own navigation.
    const hasOwnLayout = area === "admin" || area === "seller";

    // Pages in the new look bring their own header and footer.
    if (!area || area === "search" || area === "hotel") {
        return (
            <main>
                <Outlet />
                <ChatWidget />
            </main>
        );
    }

    return (
        <div className="h-screen scrollbar scrollbar-thumb-rounded relative">
            <GlobalStyles />
            {!hasOwnLayout && <Navbar />}
            <main
                style={{
                    fontFamily: "Josefin Sans, sans-serif",
                    fontOpticalSizing: "auto",
                    fontWeight: 800,
                    fontStyle: "normal",
                }}
            >
                <Outlet />
            </main>
            {!hasOwnLayout && <Footer />}
            <ChatWidget />
        </div>
    );
};

export default App;
