const menuBtn = document.querySelector(".menu-btn")
const navLinks = document.querySelector(".nav-links")

menuBtn.addEventListener("click", () => {

      navLinks.classList.toggle("active")
})

const closeBtn = document.querySelector(".close-btn");

closeBtn.addEventListener("click", () => {
      navLinks.classList.remove("active")
});

AOS.init({
    duration: 1000,
    once: false,
    offset: 100
});