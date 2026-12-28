import { useEffect, useState } from "react";
import useAction from "./useAction";

/** Runs load when the page opens. Call reload to run it again with new input. */
export default function useLoad(load) {
    const [isLoading, setIsLoading] = useState(true);
    const run = useAction();

    const reload = async (...args) => {
        setIsLoading(true);
        await run(() => load(...args));
        setIsLoading(false);
    };

    useEffect(() => {
        reload();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { isLoading, reload };
}
