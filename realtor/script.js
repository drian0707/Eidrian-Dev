const menuBtn = document.querySelector(".menu-btn")
const navLinks = document.querySelector(".nav-links")

menuBtn.addEventListener("click", () => {

      navLinks.classList.toggle("active")
})

const closeBtn = document.querySelector(".close-btn");

closeBtn.addEventListener("click", () => {
      navLinks.classList.remove("active")
});

const container =
document.querySelector(".properties-container");

const nextBtn =
document.querySelector(".next-btn");

const prevBtn =
document.querySelector(".prev-btn");

nextBtn.addEventListener("click",()=>{

    container.scrollLeft += 320;

});

prevBtn.addEventListener("click",()=>{

    container.scrollLeft -= 320;

});

//carousel 2

const containerContent =
document.querySelector(".properties-container-2");

const nextButton =
document.querySelector(".next-btn-2");

const prevButton =
document.querySelector(".prev-btn-2");

nextButton.addEventListener("click",()=>{

    containerContent.scrollLeft += 320;

});

prevButton.addEventListener("click",()=>{

    containerContent.scrollLeft -= 320;

});