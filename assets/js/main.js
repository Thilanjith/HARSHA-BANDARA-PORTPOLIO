(function () {
    // Theme toggle
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) root.setAttribute("data-theme", savedTheme);

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const current = root.getAttribute("data-theme") || "dark";
            const next = current === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
            themeBtn.textContent = next === "dark" ? "Light mode" : "Dark mode";
        });

        const current = root.getAttribute("data-theme") || "dark";
        themeBtn.textContent = current === "dark" ? "Light mode" : "Dark mode";
    }

    // Active nav link
    const path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav a").forEach(a => {
        const href = a.getAttribute("href");
        if (href === path) a.classList.add("active");
    });

    // Scroll reveal animation
    const items = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) e.target.classList.add("show");
        });
    }, { threshold: 0.12 });

    items.forEach(el => io.observe(el));

    // Contact form (demo)
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Message sent. (Demo)");
            form.reset();
        });
    }
})();
