import bookingsIcon from "@/shared/assets/bookings.png";
import profitIcon from "@/shared/assets/profit.png";
import totalIcon from "@/shared/assets/total.png";
import usersIcon from "@/shared/assets/users.png";
import StatCard from "./StatCard";

const AdminStats = ({ stats }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
        <StatCard title="Bookings" value={stats.bookings} icon={bookingsIcon} />
        <StatCard title="Total" value={stats.total} icon={totalIcon} prefix="₹" />
        <StatCard title="Profit" value={stats.profit} icon={profitIcon} prefix="₹" />
        <StatCard title="Users" value={stats.users} icon={usersIcon} />
    </div>
);

export default AdminStats;
