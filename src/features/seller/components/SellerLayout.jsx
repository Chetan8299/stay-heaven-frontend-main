import SellerNavbar from "@/features/seller/components/SellerNavbar";
import useSellerAccess from "@/features/seller/hooks/useSellerAccess";
import { Outlet } from "react-router-dom";

const SellerLayout = () => {
    useSellerAccess();

    return (
        <div className="w-full h-screen scrollbar scrollbar-thumb-rounded relative">
            <SellerNavbar />
            <main className="w-4/5 absolute left-[20%] top-[8vh]">
                <Outlet />
            </main>
        </div>
    );
};

export default SellerLayout;
