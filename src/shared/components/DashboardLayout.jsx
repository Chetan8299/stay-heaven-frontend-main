import { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import SiteHeader from "@/shared/components/SiteHeader";
import "@/shared/styles/site.css";
import "./DashboardLayout.css";

const holdScroll = (hold) => {
    document.body.style.overflow = hold ? "hidden" : "";
};

/** The frame of the host and admin areas. links are { path, label, Icon }. */
const DashboardLayout = ({ label, links, color }) => {
    useEffect(() => () => holdScroll(false), []);

    return (
        <div className="sh">
            <SiteHeader holdScroll={holdScroll} />
            <div className="sh-desk" style={{ background: color }}>
                <nav className="sh-desk-nav" aria-label={label}>
                    {links.map(({ path, label, Icon }) => (
                        <NavLink key={path} to={path} className="sh-chip">
                            <Icon size={20} strokeWidth={2.5} aria-hidden="true" />
                            {label}
                        </NavLink>
                    ))}
                </nav>
                <div className="sh-desk-main">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;
