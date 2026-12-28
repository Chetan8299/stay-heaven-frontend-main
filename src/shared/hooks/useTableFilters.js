import { useState } from "react";

/** State of a table's search box and filter dialog. */
export default function useTableFilters() {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [draft, setDraft] = useState({}); // what is ticked in the dialog
    const [applied, setApplied] = useState({}); // what the table uses

    const count = Object.keys(applied).length;

    return {
        isOpen,
        count,
        isActive: count > 0 || search !== "",
        search,
        draft,
        applied,
        setSearch,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        choose: (name, value) => setDraft((prev) => ({ ...prev, [name]: value })),
        apply: (e) => {
            e.preventDefault();
            setApplied(draft);
            setIsOpen(false);
        },
        reset: () => {
            setDraft({});
            setApplied({});
        },
    };
}
