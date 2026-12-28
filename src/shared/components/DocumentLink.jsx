/** Opens an uploaded PDF in a new tab. */
const DocumentLink = ({ url, children }) =>
    /^https?:/i.test(url) ? (
        <a href={url} target="_blank" rel="noreferrer" className="sh-text-btn">
            {children}
        </a>
    ) : (
        <span className="whitespace-nowrap">No {children}</span>
    );

export default DocumentLink;
