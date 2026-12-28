import Art from "@/shared/components/Art";
import PopHeading from "@/shared/components/PopHeading";
import SitePage from "@/shared/components/SitePage";
import useSiteMotion from "@/shared/hooks/useSiteMotion";

/** A whole page for one message, with a drawing and what to do next. */
const MessagePage = ({
    title,
    text,
    color,
    art,
    viewBox = "0 0 290 250",
    children,
}) => {
    const motion = useSiteMotion();

    return (
        <SitePage motion={motion}>
            <section className="sh-page-top sh-message" style={{ background: color }}>
                <div className="sh-in">
                    <div>
                        <PopHeading as="h1">{title}</PopHeading>
                        <p className="sh-lead">{text}</p>
                        <div className="sh-actions">{children}</div>
                    </div>
                    <Art markup={art} viewBox={viewBox} />
                </div>
            </section>
        </SitePage>
    );
};

export default MessagePage;
