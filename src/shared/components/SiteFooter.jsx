import SectionLink from "@/shared/components/SectionLink";
import { sections } from "@/shared/data/sections";
import { socialLinks, supportLinks } from "@/shared/data/footerLinks";

const SiteFooter = ({ scrollTo }) => (
    <footer className="sh-footer">
        <div className="sh-footer-grid">
            <p className="sh-lead">
                StayHeaven is an Indian marketplace that connects people looking to book
                and create hotels.
            </p>
            <nav aria-label="Explore">
                <h3>Explore</h3>
                {sections.map(({ id, label }) => (
                    <SectionLink key={id} id={id} scrollTo={scrollTo}>
                        {label}
                    </SectionLink>
                ))}
            </nav>
            <nav aria-label="Support">
                <h3>Support</h3>
                {supportLinks.map(({ href, text }) => (
                    <a key={text} href={href}>
                        {text}
                    </a>
                ))}
            </nav>
            <nav aria-label="Social">
                <h3>Say hello</h3>
                {socialLinks.map(({ href, label, icon: Icon }) => (
                    <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Icon /> {label}
                    </a>
                ))}
            </nav>
        </div>
        <p className="sh-fine">
            © {new Date().getFullYear()} StayHeaven. All rights reserved.
        </p>
        <div className="sh-wordmark" aria-hidden="true" data-wordmark>
            {[..."stayheaven"].map((letter, index) => (
                <span key={index} className="sh-letter">
                    {letter}
                </span>
            ))}
        </div>
    </footer>
);

export default SiteFooter;
