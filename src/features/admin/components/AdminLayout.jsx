import AdminNavbar from "@/features/admin/components/AdminNavbar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
    return (
        <div className="w-full h-screen scrollbar scrollbar-thumb-rounded relative">
            <AdminNavbar />
            <main className="w-4/5 absolute left-[20%] top-[8vh]">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
