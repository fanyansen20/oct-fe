import { useEffect, useRef } from "react";

export function useDebouncedEffect(
    effect: () => void | (() => void),
    deps: any[],
    delay: number
) {
    const cleanupRef = useRef<(() => void) | void>();

    useEffect(() => {
        const handler = setTimeout(() => {
            cleanupRef.current = effect();
        }, delay);

        return () => {
            clearTimeout(handler);
            if (cleanupRef.current) {
                cleanupRef.current();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}