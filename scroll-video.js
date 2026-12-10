/* SEDMA · Reproductor automático del showcase principal. */
const heroVideo = document.getElementById("hero-autoplay-video");
const skipBtn = document.getElementById("skip-video-btn");
const servicesSection = document.getElementById("servicios");

if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.play().catch(() => {
    // Algunos navegadores bloquean el autoplay hasta que existe interacción.
  });
}

if (skipBtn && servicesSection) {
  skipBtn.addEventListener("click", () => {
    servicesSection.scrollIntoView({ behavior: "smooth" });
  });
}
