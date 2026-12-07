// Food Sense - tiny interactions: the mobile menu, the hero dots and the tabs.

// --- mobile menu ---
var menuBtn = document.getElementById("menuBtn");
var sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", function () {
  var open = sidebar.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});

// close it again if the window grows to the desktop layout
window.addEventListener("resize", function () {
  if (window.innerWidth >= 1000) {
    sidebar.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// --- hero dots ---
var slides = [
  {
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1400&q=80",
    title: "Serve the Best",
    text: "Satisfy family & friends with easy, delicious recipes."
  },
  {
    img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1400&q=80",
    title: "What's Cooking?",
    text: "Browse our gallery for dependably delicious recipes."
  },
  {
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1400&q=80",
    title: "Sweet Endings",
    text: "Cakes, tarts and puddings worth the extra ten minutes."
  },
  {
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1400&q=80",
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

// --- tabs ---
var tabs = document.querySelectorAll(".tab");
tabs.forEach(function (tab) {
  tab.addEventListener("click", function (event) {
    event.preventDefault();
    tabs.forEach(function (t) { t.classList.remove("is-active"); });
    tab.classList.add("is-active");
  });
});
