import { useState } from "react";

/** Shortens long text and shows all of it while hovered. */
export default function useTruncatedText(text, maxLength) {
    const [isExpanded, setIsExpanded] = useState(false);
    const isTruncated = text.length > maxLength;

    return {
        isTruncated,
        isExpanded,
        displayText:
            isTruncated && !isExpanded ? `${text.slice(0, maxLength)}...` : text,
        expand: () => setIsExpanded(isTruncated),
        collapse: () => setIsExpanded(false),
    };
}
