
import { useEffect, useRef, useCallback } from "react";

function useInterval(callback: () => void, delay: number) {
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const callbackRef = useRef(callback);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);
    
    const start = useCallback(() => {
        if (intervalRef.current !== null) return;

        intervalRef.current = setInterval(() => {
            callbackRef.current();
        }, delay);
    }, [delay]);

    const stop = useCallback(() => {
        if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    useEffect(() => {
        return () => {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    return { start, stop };
}

export default useInterval;
