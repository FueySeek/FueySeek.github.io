(function () {
    "use strict";

    const ROUTES = {
        home: { view: "view-home", nav: "navHome", title: () => "Fuey Project (*σ´∀`)σ" },
        download: { view: "view-download", nav: "navDownload", title: () => `${t("downloadTitle")} - Fuey Project` },
        other: { view: "view-other", nav: "navOther", title: () => `${t("otherTitle")} - Fuey Project` },
        open: { view: "view-open", nav: "navOpen", title: () => `${t("aboutTitle")} - Fuey Project` }
    };

    let current = "home";
    let started = false;

    function parseHash() {
        const raw = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0].trim().toLowerCase();
        return ROUTES[raw] ? raw : "home";
    }

    function setHash(route, replace) {
        const hash = route === "home" ? "#/" : `#/${route}`;
        if (window.location.hash === hash) return;
        try {
            if (replace) window.history.replaceState(null, "", hash);
            else window.history.pushState(null, "", hash);
        } catch (e) {
            window.location.hash = hash.slice(1);
        }
    }

    function render(route) {
        const key = ROUTES[route] ? route : "home";
        const config = ROUTES[key];
        const view = document.getElementById(config.view);
        if (!view) return;

        document.querySelectorAll(".route-view").forEach(el => {
            el.classList.toggle("active", el.id === config.view);
        });

        document.querySelectorAll(".nav-item[data-route]").forEach(el => {
            el.classList.toggle("active", el.getAttribute("data-route") === key);
        });

        document.body.setAttribute("data-route", key);

        const navItem = document.getElementById(config.nav);
        if (navItem && typeof window.__setNavPageItem === "function") {
            window.__setNavPageItem(navItem);
        } else if (typeof window.__refreshNavIndicator === "function") {
            window.__refreshNavIndicator(true);
        }

        try {
            document.title = config.title();
        } catch (e) {
            document.title = "Fuey Project";
        }

        if (started) window.scrollTo({ top: 0, behavior: "auto" });
        started = true;
        current = key;
        window.__currentRoute = key;
        document.dispatchEvent(new CustomEvent("fuey-route-changed", { detail: { route: key } }));
    }

    function navigate(route, replace) {
        const key = ROUTES[route] ? route : "home";
        setHash(key, replace === true);
        render(key);
    }

    function syncFromLocation() {
        render(parseHash());
    }

    document.addEventListener("click", (e) => {
        const link = e.target.closest("a[data-route]");
        if (!link) return;
        if (e.defaultPrevented) return;
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(link.getAttribute("data-route"));
    });

    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    document.addEventListener("fuey-settings-changed", () => {
        if (ROUTES[current]) {
            try { document.title = ROUTES[current].title(); } catch (e) {}
        }
    });

    window.__navigateRoute = navigate;
    window.__refreshRoute = syncFromLocation;

    function boot() {
        render(parseHash());
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();
