import "./index.css"; // First, so component styles can override it.
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { store } from "@/app/store";
import useSession from "@/features/auth/hooks/useSession";
import Preloader from "@/shared/components/Preloader";

function Base() {
    const { isLoading } = useSession();
    return isLoading ? <Preloader /> : <RouterProvider router={router} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <Base />
        <Toaster
            toastOptions={{
                success: {
                    style: {
                        color: "green",
                        background: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    },
                },
                error: {
                    style: {
                        color: "red",
                        background: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    },
                },
            }}
            position="top-center"
            reverseOrder={false}
        />
        <Analytics />
    </Provider>,
);
