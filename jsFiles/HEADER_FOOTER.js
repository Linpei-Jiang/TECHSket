import { loadComponent } from "./include.js";

loadComponent("#header", "HEADER_FOOTER/HEADER.html", () => {
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        mobileMenu.classList.toggle("open");
    });
});

loadComponent("#keepInTouch", "HEADER_FOOTER/keepInTouch.html");
loadComponent("#footer", "HEADER_FOOTER/FOOTER.html");