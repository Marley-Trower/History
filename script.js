// Fade-in on scroll
const items = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

items.forEach(item => observer.observe(item));

// Add shadow when scrolling
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

// Animated vertical timeline line
const timeline = document.querySelector(".timeline");
const line = document.createElement("div");
line.classList.add("timeline-line");
timeline.appendChild(line);

function animateLine() {
    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // How much of the timeline is visible
    const visible = Math.min(windowHeight - rect.top, rect.height);
    const height = Math.max(0, visible);

    line.style.height = height + "px";
}

window.addEventListener("scroll", animateLine);
window.addEventListener("load", animateLine);