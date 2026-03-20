const parallaxLayer = document.querySelector(".hero-parallax");
const revealItems = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const themeToggle = document.querySelector("#theme-toggle");
const body = document.body;
const storedTheme = localStorage.getItem("prao-theme");

const applyTheme = (theme) => {
    const isDark = theme === "dark";
    body.dataset.theme = isDark ? "dark" : "light";

    if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.querySelector(".theme-toggle-label").textContent = isDark ? "Light mode" : "Dark mode";
    }
};

if (storedTheme === "dark" || storedTheme === "light") {
    applyTheme(storedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
} else {
    applyTheme("light");
}

const updateParallax = () => {
    if (!parallaxLayer || reducedMotion.matches) {
        return;
    }

    const offset = window.scrollY * 0.22;
    parallaxLayer.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
};

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) {
                continue;
            }

            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    },
    {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
    }
);

for (const item of revealItems) {
    if (reducedMotion.matches) {
        item.classList.add("visible");
        continue;
    }

    revealObserver.observe(item);
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        localStorage.setItem("prao-theme", nextTheme);
    });
}

updateParallax();

window.addEventListener("scroll", updateParallax, { passive: true });
window.addEventListener("resize", updateParallax);
window.addEventListener("load", () => {
    window.setTimeout(() => {
        body.classList.remove("is-loading");
        body.classList.add("ready");
    }, reducedMotion.matches ? 0 : 500);
});
