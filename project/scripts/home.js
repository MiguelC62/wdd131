// Home page: featured artwork cards and new work alerts.
import { artworks } from "./artworks.js";
import { createCard } from "./cards.js";

const featuredContainer = document.querySelector("#featured-artworks");
const notifyForm = document.querySelector("#notify-form");
const notifyMessage = document.querySelector("#notify-message");
const STORAGE_KEY = "arteClaudiaSubscribers";

function displayFeatured() {
  const featured = artworks.filter((artwork) => artwork.featured);
  featuredContainer.innerHTML = featured.map((artwork) => createCard(artwork)).join("");
}

// The emails saved in this browser; a damaged value counts as an empty list
function getSubscribers() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// The message appears only right after the form is sent, not on every visit
notifyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = notifyForm.email.value.trim().toLowerCase();
  const subscribers = getSubscribers();

  if (subscribers.includes(email)) {
    notifyMessage.textContent = `${email} is already on the list. Claudia will write only when there is new work or an auction.`;
  } else {
    subscribers.push(email);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subscribers));
    notifyMessage.textContent = `Thank you! We will write to ${email} only when there is new work or an auction.`;
  }

  notifyForm.reset();
});

displayFeatured();
