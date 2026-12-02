// Gallery page: all artwork cards, filtered by category and sorted.
import { artworks } from "./artworks.js";
import { createCard, formatPrice, formatSize } from "./cards.js";

const galleryContainer = document.querySelector("#gallery-artworks");
const filterButtons = document.querySelectorAll(".filter-button");
const sortSelect = document.querySelector("#sort");
const resultsMessage = document.querySelector("#results-message");
const dialog = document.querySelector("#artwork-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector("#close-dialog");
const STORAGE_KEY = "arteClaudiaCategory";

const categories = [...filterButtons].map((button) => button.dataset.category);
const savedCategory = localStorage.getItem(STORAGE_KEY);

// A saved category may no longer exist (the filters changed), so fall back to "All"
let currentCategory = categories.includes(savedCategory) ? savedCategory : "All";

// Sold works have no price, so the price orders show them last
function comparePrice(a, b, direction) {
  if (a.sold !== b.sold) {
    return a.sold ? 1 : -1;
  }
  if (a.sold) {
    return b.year - a.year;
  }
  return (a.price - b.price) * direction;
}

function sortArtworks(list, order) {
  const sorted = [...list];
  if (order === "price-low") {
    sorted.sort((a, b) => comparePrice(a, b, 1));
  } else if (order === "price-high") {
    sorted.sort((a, b) => comparePrice(a, b, -1));
  } else {
    sorted.sort((a, b) => b.year - a.year);
  }
  return sorted;
}

function displayGallery() {
  const filtered = currentCategory === "All"
    ? artworks
    : artworks.filter((artwork) => artwork.category === currentCategory);
  const sorted = sortArtworks(filtered, sortSelect.value);

  galleryContainer.innerHTML = sorted.map((artwork) => createCard(artwork, true)).join("");

  const label = currentCategory === "All" ? "all categories" : currentCategory;
  const word = sorted.length === 1 ? "painting" : "paintings";
  resultsMessage.textContent = `Showing ${sorted.length} ${word} in ${label}.`;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === currentCategory;
    button.setAttribute("aria-pressed", `${isActive}`);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;
    localStorage.setItem(STORAGE_KEY, currentCategory);
    displayGallery();
  });
});

sortSelect.addEventListener("change", displayGallery);

// Large view of a painting: opens on click, closes with Esc, the button or a click outside
function openArtwork(artwork) {
  dialogContent.innerHTML = `
    <img src="${artwork.image}" alt="${artwork.alt}" width="800" height="800" loading="lazy" decoding="async">
    <figcaption id="dialog-title"><span lang="es">${artwork.title}</span> · ${formatSize(artwork)} · ${formatPrice(artwork)}</figcaption>`;
  dialog.showModal();
}

galleryContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".zoom-button");
  if (button) {
    const artwork = artworks.find((item) => item.id === Number(button.dataset.id));
    openArtwork(artwork);
  }
});

closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

displayGallery();
