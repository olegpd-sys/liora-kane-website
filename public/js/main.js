document.getElementById("year").textContent = new Date().getFullYear();

// Add public/images/liora-hero.webp to show the portrait in the hero section.
const hero = document.querySelector(".hero-image");
const portrait = new Image();
portrait.onload = () => {
  hero.style.backgroundImage = 'url("/images/liora-hero.webp")';
  hero.classList.add("has-image");
};
portrait.src = "/images/liora-hero.webp";

// Temporary links are intentionally disabled until the final URLs are supplied.
document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      const service = link.dataset.placeholderLink;
      alert(`The ${service} link will be added before launch.`);
    }
  });
});
