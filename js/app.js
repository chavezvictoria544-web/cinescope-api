const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("results");
const message = document.getElementById("message");

const API_BASE_URL = "https://api.tvmaze.com";

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const query = searchInput.value.trim();

  if (!query) {
    showMessage("Por favor escribe el nombre de una serie.");
    return;
  }

  await searchShows(query);
});

async function searchShows(query) {
  try {
    showMessage("Buscando series...");
    resultsContainer.innerHTML = "";

    const response = await axios.get(`${API_BASE_URL}/search/shows?q=${query}`);
    const shows = response.data;

    if (shows.length === 0) {
      showMessage("No se encontraron resultados.");
      return;
    }

    showMessage("");
    renderShows(shows);
  } catch (error) {
    console.error(error);
    showMessage("Ocurrió un error al obtener los datos. Intenta nuevamente.");
  }
}

function renderShows(shows) {
  resultsContainer.innerHTML = shows
    .map(({ show }) => {
      const image = show.image 
        ? show.image.medium 
        : "https://via.placeholder.com/210x295?text=Sin+imagen";

      const rating = show.rating.average 
        ? show.rating.average 
        : "Sin rating";

      const genres = show.genres.length > 0 
        ? show.genres.join(", ") 
        : "Sin género";

      const summary = show.summary 
        ? cleanHTML(show.summary) 
        : "Sin descripción disponible.";

      return `
        <article class="card">
          <img src="${image}" alt="Poster de ${show.name}" class="card__image" />

          <div class="card__content">
            <h3>${show.name}</h3>
            <p><strong>Género:</strong> ${genres}</p>
            <p><strong>Idioma:</strong> ${show.language || "No disponible"}</p>
            <p><strong>Rating:</strong> ${rating}</p>
            <p class="card__summary">${summary}</p>

            <a href="details.html?id=${show.id}" class="card__button">
              Ver detalles
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function cleanHTML(text) {
  return text.replace(/<[^>]*>/g, "");
}

function showMessage(text) {
  message.textContent = text;
}