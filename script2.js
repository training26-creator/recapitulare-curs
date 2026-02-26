// Datele de configurare TMDB
const API_KEY = "f765b922e7e0e80736acaa0ade8dc73b"; // Trebuie să îți faci cont pe themoviedb.org
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";
const SEARCH_URL = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=`;

const movieGrid = document.getElementById("movie-grid");
const searchInput = document.querySelector(".search-bar input");

// 1. Funcția care aduce filmele (Popular Movies prin default)
async function getMovies(url) {
  const res = await fetch(url);
  const data = await res.json();

  // Afișăm filmele primite
  showMovies(data.results);
}

// 2. Funcția care randează cardurile în HTML
function showMovies(movies) {
  movieGrid.innerHTML = ""; // Curățăm grila înainte de a pune filme noi

  movies.forEach((movie) => {
    const { title, poster_path, release_date, id } = movie;

    // Verificăm dacă filmul are poster, dacă nu punem o imagine placeholder
    const posterImg = poster_path
      ? IMG_URL + poster_path
      : "https://via.placeholder.com/250x375?text=Fara+Imagine";

    const movieElement = document.createElement("article");
    movieElement.classList.add("movie-card");

    movieElement.innerHTML = `
            <div class="movie-poster">
                <img src="${posterImg}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="movie-info">
                <h3>${title}</h3>
                <p>An: ${release_date ? release_date.split("-")[0] : "N/A"}</p>
                <button onclick="console.log('ID Film: ${id}')">Detalii</button>
            </div>
        `;

    movieGrid.appendChild(movieElement);
  });
}

// 3. Logica de Căutare (Search)
searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value;

  if (searchTerm && searchTerm !== "") {
    getMovies(SEARCH_URL + searchTerm);
  } else {
    // Dacă input-ul e gol, afișăm din nou filmele populare
    getMovies(
      `${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}`,
    );
  }
});

// Apelul inițial pentru a popula pagina la încărcare
getMovies(
  `${BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}`,
);
