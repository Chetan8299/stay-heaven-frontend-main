import SiteFooter from "@/shared/components/SiteFooter";
import SiteHeader from "@/shared/components/SiteHeader";
import "@/shared/styles/site.css";

/**
 * A page in the new look: header, content and footer. motion comes from
 * useSiteMotion. Only the home page passes scrollToSection.
 */
const SitePage = ({ motion, scrollToSection, children }) => (
    <div className="sh" ref={motion.rootRef}>
        <SiteHeader scrollTo={scrollToSection} holdScroll={motion.holdScroll} />
        {children}
        <SiteFooter scrollTo={scrollToSection} />
    </div>
);

export default SitePage;
