// Grab elements once so we're not querying the DOM repeatedly
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeBtn = document.getElementById("lightboxClose");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;
let visibleItems = [...galleryItems]; // items currently shown (respects active filter)

// ---- Category filtering ----
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;

    galleryItems.forEach(item => {
      const matches = category === "all" || item.dataset.category === category;
      item.classList.toggle("hidden", !matches);
    });

    // Recalculate which items are visible, since lightbox navigation
    // should only move through what's currently on screen
    visibleItems = [...galleryItems].filter(item => !item.classList.contains("hidden"));
  });
});

// ---- Open lightbox on click ----
galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    visibleItems = [...galleryItems].filter(i => !i.classList.contains("hidden"));
    currentIndex = visibleItems.indexOf(item);
    showImage(currentIndex);
    lightbox.classList.add("active");
  });
});

function showImage(index) {
  const item = visibleItems[index];
  const img = item.querySelector("img");
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = img.alt;
}

// ---- Navigation ----
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  showImage(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  showImage(currentIndex);
});

closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

// Close if clicking outside the image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

// ---- Keyboard support: arrows to navigate, Esc to close ----
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;

  if (e.key === "ArrowLeft") prevBtn.click();
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "Escape") lightbox.classList.remove("active");
});
