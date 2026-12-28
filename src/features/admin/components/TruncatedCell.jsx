import useTruncatedText from "@/features/admin/hooks/useTruncatedText";

const TruncatedCell = ({ text, maxLength = 25 }) => {
    const { isTruncated, isExpanded, displayText, expand, collapse } = useTruncatedText(
        text,
        maxLength,
    );

    return (
        <div className="relative group" onMouseEnter={expand} onMouseLeave={collapse}>
            <span className="text-gray-700">{displayText}</span>
            {isTruncated && !isExpanded && (
                <div className="hidden group-hover:block absolute z-10 bg-white border border-gray-200 shadow-lg rounded-md p-2 min-w-[200px] max-w-[400px] whitespace-normal">
                    {text}
                </div>
            )}
        </div>
    );
};

export default TruncatedCell;
