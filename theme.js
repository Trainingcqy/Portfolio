// The page head applies the initial theme before first paint; this keeps it in sync afterwards.
(function () {
    const STORAGE_KEY = "theme";
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const toggle = document.getElementById("theme-toggle");

    function storedTheme() {
        let value = "";
        try {
            value = localStorage.getItem(STORAGE_KEY);
        } catch {
            value = "";
        }
        return value === "dark" || value === "light" ? value : "";
    }

    function updateLabel() {
        const dark = root.dataset.theme === "dark";
        toggle.setAttribute("aria-label", dark ? "切换浅色模式" : "切换深色模式");
        toggle.setAttribute("aria-pressed", String(dark));
    }

    // Elements with a color transition would otherwise reach the new theme later than the rest of the page.
    function applyTheme(next, persist) {
        const style = document.createElement("style");
        style.textContent = "*, *::before, *::after { transition: none !important; }";
        document.head.append(style);
        root.dataset.theme = next;
        root.style.colorScheme = next;
        // Reading layout applies the new colors while transitions are still off.
        void document.body.offsetWidth;
        setTimeout(() => style.remove());
        updateLabel();
        if (!persist) return;
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // The toggle keeps working when storage is unavailable.
        }
    }

    toggle.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
    media.addEventListener("change", () => {
        if (!storedTheme()) applyTheme(media.matches ? "dark" : "light", false);
    });
    updateLabel();
})();
