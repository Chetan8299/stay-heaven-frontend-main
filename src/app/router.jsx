import { createBrowserRouter } from "react-router-dom";
import App from "@/app/App";
import Home from "@/features/hotels/pages/Home";
import SignUp from "@/features/auth/pages/SignUp";
import Login from "@/features/auth/pages/Login";
import Search from "@/features/hotels/pages/Search";
import HotelDetails from "@/features/hotels/pages/HotelDetails";
import Profile from "@/features/profile/pages/Profile";
import PaymentSuccess from "@/features/bookings/pages/PaymentSuccess";
import PaymentFailed from "@/features/bookings/pages/PaymentFailed";
import NotFound from "@/shared/components/NotFound";
import ForgotPassword from "@/features/auth/pages/ForgotPassword";
import PreviousBookings from "@/features/bookings/pages/PreviousBookings";
import AdminLayout from "@/features/admin/components/AdminLayout";
import AdminDashboard from "@/features/admin/pages/AdminDashboard";
import HotelRequests from "@/features/admin/pages/HotelRequests";
import AdminHotels from "@/features/admin/pages/AdminHotels";
import BecomeSeller from "@/features/seller/pages/BecomeSeller";
import AdminUsers from "@/features/admin/pages/AdminUsers";
import AdminBookings from "@/features/admin/pages/AdminBookings";
import ResetPassword from "@/features/auth/pages/ResetPassword";
import SellerLayout from "@/features/seller/components/SellerLayout";
import SellerDashboard from "@/features/seller/pages/SellerDashboard";
import CreateHotel from "@/features/seller/pages/CreateHotel";
import SellerHotels from "@/features/seller/pages/SellerHotels";
import OrderRequests from "@/features/seller/pages/OrderRequests";
import SellerBookings from "@/features/seller/pages/SellerBookings";
import HotelDeleteRequests from "@/features/admin/pages/HotelDeleteRequests";
import SellerRequests from "@/features/admin/pages/SellerRequests";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/search",
                element: <Search />,
            },
            {
                path: "/hotel/:id",
                element: <HotelDetails />,
            },
            {
                path: "/profile",
                element: <Profile />,
            },
            {
                path: "/success",
                element: <PaymentSuccess />,
            },
            {
                path: "/fail",
                element: <PaymentFailed />,
            },
            {
                path: "/previousBookings",
                element: <PreviousBookings />,
            },
            {
                path: "/sellerForm",
                element: <BecomeSeller />,
            },
            {
                path: "*",
                element: <NotFound />,
            },
            {
                path: "/admin",
                element: <AdminLayout />,
                children: [
                    {
                        path: "dashboard",
                        element: <AdminDashboard />,
                    },
                    {
                        path: "hotel-requests",
                        element: <HotelRequests />,
                    },
                    {
                        path: "hotels",
                        element: <AdminHotels />,
                    },
                    {
                        path: "hotels-delete-request",
                        element: <HotelDeleteRequests />,
                    },
                    {
                        path: "users",
                        element: <AdminUsers />,
                    },
                    {
                        path: "become-seller",
                        element: <SellerRequests />,
                    },
                    {
                        path: "bookings",
                        element: <AdminBookings />,
                    },
                ],
            },
            {
                path: "/seller",
                element: <SellerLayout />,
                children: [
                    {
                        path: "dashboard",
                        element: <SellerDashboard />,
                    },
                    {
                        path: "requests",
                        element: <CreateHotel />,
                    },
                    {
                        path: "order-requests",
                        element: <OrderRequests />,
                    },
                    {
                        path: "hotels",
                        element: <SellerHotels />,
                    },
                    {
                        path: "bookings",
                        element: <SellerBookings />,
                    },
                ],
            },
        ],
    },
    {
        path: "/signup",
        element: <SignUp />,
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/forgotPassword",
        element: <ForgotPassword />,
    },
    {
        path: "/resetPassword/:id/:token",
        element: <ResetPassword />,
    },
]);
