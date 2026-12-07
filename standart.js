const topbar = document.querySelector('.topbar');
const side = document.querySelector('.sidebar');
const mobile = window.matchMedia("(min-width: 900px)");
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 80) {
        topbar.classList.add('hidden');
        side.classList.remove('up');
    } else {
        topbar.classList.remove('hidden');
        side.classList.add('up');
    }

    lastScrollY = currentScrollY;
}, { passive: true });

if (!mobile.matches) {
    document.querySelectorAll(".retractable").forEach(section => {
        const heading = section.querySelector("h2");

        heading.addEventListener("click", () => {
            if (section.classList.contains("extended")) {
                section.classList.remove("extended");
            } else {
                section.classList.add("extended");
            }
        })
    });
} else {
    console.log("Desktop mode");
}