// Mobile menu
const burger = document.querySelector(".burger");
const mobileNav = document.querySelector(".mobileNav");

burger?.addEventListener("click", () => {
  const expanded = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!expanded));
  mobileNav.hidden = expanded;
});

// Close mobile nav after click
mobileNav?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    burger.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();