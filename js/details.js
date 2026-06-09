const detailsContent = document.getElementById("detailsContent");
const episodesContainer = document.getElementById("episodes");

const API_BASE_URL = "https://api.tvmaze.com";

document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const showId = params.get("id");

  if (!showId) {
    detailsContent.innerHTML = "<p>No se encontró la serie seleccionada.</p>";
    return;
  }

  await getShowDetails(showId);
  await getShowEpisodes(showId);
});

async function getShowDetails(showId) {
  try {
    const response = await axios.get(`${API_BASE_URL}/shows/${showId}`);
    const show = response.data;

    const image = show.image 
      ? show.image.medium 
      : "https://via.placeholder.com/210x295?text=Sin+imagen";

    const genres = show.genres.length > 0 
      ? show.genres.join(", ") 
      : "Sin género";

    const rating = show.rating.average 
      ? show.rating.average 
      : "Sin rating";

    const summary = show.summary 
      ? cleanHTML(show.summary) 
      : "Sin descripción disponible.";

    detailsContent.innerHTML = `
      <article class="detail-card">
        <img src="${image}" alt="Poster de ${show.name}" class="detail-card__image" />

        <div class="detail-card__info">
          <h3>${show.name}</h3>
          <p><strong>Género:</strong> ${genres}</p>
          <p><strong>Idioma:</strong> ${show.language || "No disponible"}</p>
          <p><strong>Estado:</strong> ${show.status || "No disponible"}</p>
          <p><strong>Estreno:</strong> ${show.premiered || "No disponible"}</p>
          <p><strong>Rating:</strong> ${rating}</p>
          <p>${summary}</p>
        </div>
      </article>
    `;
  } catch (error) {
    console.error(error);
    detailsContent.innerHTML = "<p>Error al cargar los detalles de la serie.</p>";
  }
}

async function getShowEpisodes(showId) {
  try {
    const response = await axios.get(`${API_BASE_URL}/shows/${showId}/episodes`);
    const episodes = response.data;

    if (episodes.length === 0) {
      episodesContainer.innerHTML = "<p>No hay episodios disponibles.</p>";
      return;
    }

    episodesContainer.innerHTML = episodes
      .slice(0, 12)
      .map((episode) => {
        return `
          <article class="episode">
            <h3>${episode.name}</h3>
            <p><strong>Temporada:</strong> ${episode.season}</p>
            <p><strong>Episodio:</strong> ${episode.number}</p>
            <p><strong>Fecha de estreno:</strong> ${episode.airdate || "No disponible"}</p>
          </article>
        `;
      })
      .join("");
  } catch (error) {
    console.error(error);
    episodesContainer.innerHTML = "<p>Error al cargar los episodios.</p>";
  }
}

function cleanHTML(text) {
  return text.replace(/<[^>]*>/g, "");
}