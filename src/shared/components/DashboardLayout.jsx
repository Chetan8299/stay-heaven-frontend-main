import { useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import SiteHeader from "@/shared/components/SiteHeader";
import "@/shared/styles/site.css";
import "./DashboardLayout.css";

const holdScroll = (hold) => {
    document.body.style.overflow = hold ? "hidden" : "";
};

/** The frame of the host and admin areas. links are { path, label, Icon }. */
const DashboardLayout = ({ label, links, color }) => {
    const navRef = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => () => holdScroll(false), []);

    useEffect(() => {
        window.scrollTo(0, 0);
        // On a phone the current link can be off to the side.
        navRef.current
            .querySelector("[aria-current]")
            ?.scrollIntoView({ block: "nearest", inline: "center" });
    }, [pathname]);

    return (
        <div className="sh">
            <SiteHeader holdScroll={holdScroll} />
            <div className="sh-desk" style={{ background: color }}>
                <nav ref={navRef} className="sh-desk-nav" aria-label={label}>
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
