const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");
const toggle = document.getElementById("theme-toggle");

burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
