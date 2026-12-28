/**
 * An illustration from the art folder. The markup is built only from constants
 * there, which is why it is safe to insert. Without a label it is decoration.
 */
const Art = ({ markup, viewBox, label, svgRef, ...props }) => (
    <svg
        ref={svgRef}
        viewBox={viewBox}
        dangerouslySetInnerHTML={{ __html: markup }}
        {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
        {...props}
    />
);

export default Art;
