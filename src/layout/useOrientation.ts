import { useEffect, useState } from "react";

export default function useOrientation() {
    const [orientation, setOrientation] = useState<"portrait" | "landscape">(
        window.matchMedia("(orientation: portrait)").matches
            ? "portrait"
            : "landscape"
    );

    useEffect(() => {
        const handleChange = () => {
            if (window.matchMedia("(orientation: portrait)").matches) {
                setOrientation("portrait");
            } else {
                setOrientation("landscape");
            }
        };

        // Listen for changes
        window.addEventListener("orientationchange", handleChange);

        // Fallback: matchMedia listener (more reliable in iOS/Chrome)
        const portraitQuery = window.matchMedia("(orientation: portrait)");
        portraitQuery.addEventListener("change", handleChange);

        return () => {
            window.removeEventListener("orientationchange", handleChange);
            portraitQuery.removeEventListener("change", handleChange);
        };
    }, []);

    return orientation;
}
