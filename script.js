// Food Sense - tiny interactions: the mobile menu and the hero dots.

// --- mobile menu ---
var menuBtn = document.getElementById("menuBtn");
var sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", function () {
  var open = sidebar.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  menuBtn.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});

// close the menu again if the window is widened to the desktop layout
window.addEventListener("resize", function () {
  if (window.innerWidth >= 1000) {
    sidebar.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.querySelector("i").className = "fa-solid fa-bars";
  }
});

// --- hero dots ---
var slides = [
  {
    img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1400&q=80",
    title: "What's Cooking?",
    text: "Browse our gallery for dependably delicious recipes."
  },
  {
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1400&q=80",
    title: "Fresh & Simple",
    text: "Weeknight bowls that come together in under half an hour."
  },
  {
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1400&q=80",
    title: "Sweet Endings",
    text: "Cakes, tarts and puddings worth the extra ten minutes."
  },
  {
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1400&q=80",
    title: "From the Market",
    text: "What looks good this week, and how to cook it."
  }
];

var heroImg = document.getElementById("heroImg");
var heroTitle = document.getElementById("heroTitle");
var heroText = document.getElementById("heroText");
var dots = document.querySelectorAll(".dot");

dots.forEach(function (dot, index) {
  dot.addEventListener("click", function () {
    dots.forEach(function (d) { d.classList.remove("is-active"); });
    dot.classList.add("is-active");
    heroImg.src = slides[index].img;
    heroTitle.textContent = slides[index].title;
    heroText.textContent = slides[index].text;
  });
});
