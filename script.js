/* ===== MOBILE NAV MENU ===== */
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

/* Close menu when clicking on a link (mobile only) */
document.querySelectorAll("#nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

/* ===== OPTIONAL: Add scroll animation or effects later ===== */
/* Example:
AOS.init({
  duration: 1000,
  once: true
});
*/
