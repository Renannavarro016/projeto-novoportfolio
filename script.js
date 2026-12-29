// Ano automático no rodapé
const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Animações ao rolar a página
const elements = document.querySelectorAll(
    "section, .skill-card, .project-card, .experience-card"
);

elements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});