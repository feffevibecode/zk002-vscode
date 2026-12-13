const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.showModal();
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

const galleryGrid = document.querySelector(".gallery-grid");
const galleryToggle = document.querySelector(".gallery-link");

galleryToggle.addEventListener("click", () => {
  const expanded = galleryGrid.classList.toggle("expanded");
  galleryToggle.setAttribute("aria-expanded", String(expanded));
  galleryToggle.innerHTML = expanded
    ? 'Skrýt další fotografie <span>−</span>'
    : 'Zobrazit celou fotogalerii <span>+</span>';
});

document.querySelector("[data-voucher-link]").addEventListener("click", () => {
  const serviceSelect = document.querySelector(".booking-form select");
  serviceSelect.value = "Dárkový poukaz";
});
