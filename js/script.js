
const hamburger = document.getElementById("hamburger");
const closeMenu = document.getElementById("close-menu");
const sideMenu = document.getElementById("side-menu");
const overlay = document.getElementById("menu-overlay");

function openMenu() {
    sideMenu.classList.add("active");
    overlay.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
}

function closeSideMenu() {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeSideMenu);
overlay.addEventListener("click", closeSideMenu);

