
const movies = [
  {
    id: 1,
    title: "Dune: Part Two",
    year: 2024,
    genre: "Sci-Fi",
    rating: 8.5,
    poster: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_.jpg",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family."
  },
  {
    id: 2,
    title: "Oppenheimer",
    year: 2023,
    genre: "Drama",
    rating: 8.3,
    poster: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    description: "The story of J. Robert Oppenheimer and his role in the development of the atomic bomb."
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.7,
    poster: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQojflbDI-nEPPlCjuv-fnGYoyrevqz5jKH6WaO69SKhoR_Bxd5",
    description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars."
  },
  {
    id: 4,
    title: "The Batman",
    year: 2022,
    genre: "Action",
    rating: 7.8,
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "Batman investigates corruption in Gotham City while pursuing a mysterious killer."
  },
  {
    id: 5,
    title: "Blade Runner 2049",
    year: 2017,
    genre: "Sci-Fi",
    rating: 8.0,
    poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    description: "A young blade runner discovers a secret that could change the future of humanity."
  },
  {
    id: 6,
    title: "Inception",
    year: 2010,
    genre: "Action",
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "A skilled thief enters people's dreams to steal secrets and attempt an impossible mission."
  },
  {
    id: 7,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi",
    rating: 8.7,
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description: "A computer hacker discovers the truth about his reality and joins a rebellion."
  },
  {
    id: 8,
    title: "Joker",
    year: 2019,
    genre: "Drama",
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A troubled comedian struggles with society and gradually transforms into the Joker."
  },
  {
    id: 9,
    title: "Avatar: The Way of Water",
    year: 2022,
    genre: "Action",
    rating: 7.5,
    poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    description: "Jake Sully and his family explore the oceans of Pandora and face new threats."
  },
  {
    id: 10,
    title: "The Dark Knight",
    year: 2008,
    genre: "Thriller",
    rating: 9.0,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces the Joker, a criminal mastermind threatening Gotham City."
  }
];


function getFavorites() {
  return JSON.parse(localStorage.getItem("cinematchFavorites")) || [];
}

function saveFavorites(favorites) {
  localStorage.setItem(
    "cinematchFavorites",
    JSON.stringify(favorites)
  );
}


function createCard(movie) {
  const favorites = getFavorites();
  const isFavorite = favorites.includes(movie.id);

  return `
    <article class="movie-card">
      <a class="card-link" href="movie.html?id=${movie.id}">
        <div class="poster-wrap">
          <img class="poster"
               src="${movie.poster}"
               alt="${movie.title}"
               loading="lazy">
        </div>
      </a>

      <div class="card-info">
        <h3>${movie.title}</h3>
        <p>${movie.year} &nbsp; • &nbsp; ${movie.genre}</p>

        <div class="card-bottom">
          <span class="rating">★ ${movie.rating}</span>

          <button
            class="heart ${isFavorite ? "active" : ""}"
            onclick="toggleFavorite(${movie.id})"
            aria-label="Toggle favorite"
            title="Add to favorites">
            ${isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  `;
}


function renderMovies(list, elementId) {
  const grid = document.getElementById(elementId);

  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = '<p class="empty-message">No movies found.</p>';
    return;
  }

  grid.innerHTML = list.map(createCard).join("");
}


function toggleFavorite(id) {
  let favorites = getFavorites();

  if (favorites.includes(id)) {
    favorites = favorites.filter(movieId => movieId !== id);
  } else {
    favorites.push(id);
  }

  saveFavorites(favorites);

  initializePage();
}


function renderMovieDetail() {
  const container = document.getElementById("movieDetail");

  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;

  const movie = movies.find(item => item.id === id);

  if (!movie) {
    container.innerHTML = '<p class="empty-message">Movie not found.</p>';
    return;
  }

  const isFavorite = getFavorites().includes(movie.id);

  container.innerHTML = `
    <img class="detail-poster"
         src="${movie.poster}"
         alt="${movie.title}">

    <div class="detail-info">
      <span class="eyebrow">FILM DETAILS</span>
      <h1>${movie.title}</h1>

      <div class="meta">
        ${movie.year} &nbsp; | &nbsp;
        ${movie.genre} &nbsp; | &nbsp;
        ★ ${movie.rating}
      </div>

      <h3>Synopsis</h3>
      <p>${movie.description}</p>

      <button
        class="btn"
        onclick="toggleFavorite(${movie.id})">
        ${isFavorite ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
      </button>
    </div>
  `;
}


function renderFavorites() {
  const favoriteIds = getFavorites();

  const favoriteMovies = movies.filter(movie =>
    favoriteIds.includes(movie.id)
  );

  renderMovies(favoriteMovies, "favoriteGrid");
}


function setupFilters() {
  const search = document.getElementById("searchInput");
  const genre = document.getElementById("genreFilter");

  if (!search || !genre) return;

  function filterMovies() {
    const searchValue = search.value.toLowerCase();
    const genreValue = genre.value;

    const filtered = movies.filter(movie => {
      const matchesName = movie.title
        .toLowerCase()
        .includes(searchValue);

      const matchesGenre =
        genreValue === "all" || movie.genre === genreValue;

      return matchesName && matchesGenre;
    });

    renderMovies(filtered, "movieGrid");
  }

  search.addEventListener("input", filterMovies);
  genre.addEventListener("change", filterMovies);
}


function initializePage() {
  renderMovies(movies, "movieGrid");
  renderFavorites();
  renderMovieDetail();
  renderMovies(movies.slice(0, 3), "componentGrid");
}

document.addEventListener("DOMContentLoaded", () => {
  initializePage();
  setupFilters();
});
