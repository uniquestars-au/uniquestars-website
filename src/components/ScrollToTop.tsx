import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop
 * - Smoothly scrolls to a `#hash` element if present (retrying briefly for lazy routes),
 *   or resets scroll position to the top on standard navigation.
 */
export default function ScrollToTop() {
    const location = useLocation();
    const { pathname, search, hash, key } = location;

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
            return;
        }

        const targetId = hash.slice(1);
        let cancelled = false;
        let attempts = 0;

        const tryScroll = () => {
            if (cancelled) return;
            const el = document.getElementById(targetId);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }
            if (attempts < 15) {
                attempts += 1;
                window.setTimeout(tryScroll, 80);
            }
        };

        tryScroll();
        return () => {
            cancelled = true;
        };
    }, [pathname, search, hash, key]);

    return null;
}
