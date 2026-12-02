// Card helpers shared by the home page and the gallery page.

// Sold works have no price
export function formatPrice(artwork) {
  return artwork.sold ? "Sold" : `$${artwork.price.toLocaleString("en-US")}`;
}

export function formatSize(artwork) {
  const widthCm = Math.round(artwork.width * 2.54);
  const heightCm = Math.round(artwork.height * 2.54);
  return `${artwork.width} × ${artwork.height} in (${widthCm} × ${heightCm} cm)`;
}

function createImage(artwork) {
  return `<img src="${artwork.thumbnail}" srcset="${artwork.thumbnail} 1x, ${artwork.image} 2x" alt="${artwork.alt}" width="400" height="400" loading="lazy" decoding="async">`;
}

// With zoom, the image is a button that opens the large version (gallery page)
export function createCard(artwork, zoom = false) {
  const image = zoom
    ? `<button class="zoom-button" type="button" data-id="${artwork.id}" aria-label="Enlarge ${artwork.title}">${createImage(artwork)}</button>`
    : createImage(artwork);

  return `
    <article class="card">
      ${image}
      <div class="card-body">
        <h3 lang="es">${artwork.title}</h3>
        <p>${artwork.category} · ${artwork.year}</p>
        <p>${artwork.technique}</p>
        <p>${formatSize(artwork)}</p>
        <p class="${artwork.sold ? "sold" : "price"}">${formatPrice(artwork)}</p>
      </div>
    </article>`;
}
