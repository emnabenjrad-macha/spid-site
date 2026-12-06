document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("plan-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const zoomInBtn = document.getElementById("zoom-in");
  const zoomOutBtn = document.getElementById("zoom-out");
  const closeBtn = document.getElementById("lightbox-close");
  const zoomLevelText = document.getElementById("zoom-level");
  let zoom = 1;

  const setZoom = (val) => {
    zoom = Math.min(Math.max(val, 0.5), 3);
    lightboxImg.style.transform = `scale(${zoom})`;
    zoomLevelText.textContent = `${Math.round(zoom * 100)}%`;
  };

  document.querySelectorAll(".gal img, .plans img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      setZoom(1);
      lightbox.classList.add("is-open");
    });
  });

  zoomInBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(zoom + 0.25);
  });

  zoomOutBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(zoom - 0.25);
  });

  closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeBtn.click();
  });
});