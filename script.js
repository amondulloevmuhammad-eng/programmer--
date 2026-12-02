
const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "fantasy",
    category: "Фантастика",
    year: 2010,
    rating: "8.8",
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "Як гурӯҳи мутахассисон ба ҷаҳони орзуҳо ворид шуда, барои иҷрои рисолати ғайриоддӣ мубориза мебаранд.",
    trailer: "Inception official trailer"
  },
  {
    id: 2,
    title: "Interstellar",
    genre: "fantasy",
    category: "Фантастика",
    year: 2014,
    rating: "8.7",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "Сафари ҳаяҷонбахши кайҳонӣ барои ёфтани ояндаи инсоният.",
    trailer: "Interstellar official trailer"
  },
  {
    id: 3,
    title: "The Dark Knight",
    genre: "action",
    category: "Экшн",
    year: 2008,
    rating: "9.0",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Қаҳрамони Готэм барои ҳифзи шаҳр бо душмани хатарнок рӯ ба рӯ мешавад.",
    trailer: "The Dark Knight official trailer"
  },
  {
    id: 4,
    title: "Avatar",
    genre: "adventure",
    category: "Саргузашт",
    year: 2009,
    rating: "7.9",
    image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    description: "Сафари аҷиб ба сайёраи Пандора ва ҷаҳони пур аз асрор.",
    trailer: "Avatar 2009 official trailer"
  },
  {
    id: 5,
    title: "The Hangover",
    genre: "comedy",
    category: "Комедия",
    year: 2009,
    rating: "7.7",
    image: "https://image.tmdb.org/t/p/w500/A0uS9rHR56FeBtpjVki16M5xxSW.jpg",
    description: "Се дӯст баъди як шаби ғайриоддӣ ба саргузаштҳои хандаовар гирифтор мешаванд.",
    trailer: "The Hangover official trailer"
  },
  {
    id: 6,
    title: "The Shawshank Redemption",
    genre: "drama",
    category: "Драма",
    year: 1994,
    rating: "9.3",
    image: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    description: "Қиссаи дӯстӣ, умед ва сабр дар шароити душвори зиндагӣ.",
    trailer: "The Shawshank Redemption official trailer"
  },
  {
    id: 7,
    title: "John Wick",
    genre: "action",
    category: "Экшн",
    year: 2014,
    rating: "7.4",
    image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    description: "Қиссаи як шахси собиқ, ки ба ҷаҳони хатарнок бармегардад.",
    trailer: "John Wick official trailer"
  },
  {
    id: 8,
    title: "Jumanji",
    genre: "adventure",
    category: "Саргузашт",
    year: 2017,
    rating: "6.9",
    image: "https://image.tmdb.org/t/p/w500/bXrZ5iHBEjH7WMidbUDQ0U2xbmr.jpg",
    description: "Чор дӯст ба дохили бозии пурасрор ворид мешаванд.",
    trailer: "Jumanji Welcome to the Jungle official trailer"
  },
  {
    id: 9,
    title: "The Mask",
    genre: "comedy",
    category: "Комедия",
    year: 1994,
    rating: "6.9",
    image: "https://image.tmdb.org/t/p/w500/xbbXp9px4o8OQn8qVq3K1zWwG6o.jpg",
    description: "Як ниқоби ҷодугарӣ зиндагии марди одиро тағйир медиҳад.",
    trailer: "The Mask 1994 official trailer"
  },
  {
    id: 10,
    title: "Titanic",
    genre: "drama",
    category: "Драма",
    year: 1997,
    rating: "7.9",
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description: "Қиссаи машҳури киштии бузург ва саргузашти мусофирони он.",
    trailer: "Titanic 1997 official trailer"
  }
];

const movieGrid = document.getElementById("movieGrid");
const favoriteGrid = document.getElementById("favoriteGrid");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");

const modal = document.getElementById("movieModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalDetails = document.getElementById("modalDetails");

let favorites = JSON.parse(
  localStorage.getItem("dushanbeFavorites") || "[]"
);

function saveFavorites() {
  localStorage.setItem(
    "dushanbeFavorites",
    JSON.stringify(favorites)
  );
}

function createMovieCard(movie) {
  const isFavorite = favorites.includes(movie.id);

  return `
    <article class="movie-card">
      <button
        class="favorite-btn ${isFavorite ? "active" : ""}"
        data-favorite="${movie.id}"
        aria-label="Илова ба дӯстдоштаҳо"
      >
        ${isFavorite ? "♥" : "♡"}
      </button>

      <img
        src="${movie.image}"
        alt="${movie.title}"
        loading="lazy"
        data-details="${movie.id}"
      >

      <div class="movie-info" data-details="${movie.id}">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.rating} | ${movie.year}</p>
        <p>${movie.category}</p>
      </div>
    </article>
  `;
}

function renderMovies(list = movies) {
  movieGrid.innerHTML = list.length
    ? list.map(createMovieCard).join("")
    : '<p class="empty-message">Филм ёфт нашуд!</p>';

  renderFavorites();
}

function renderFavorites() {
  const favoriteMovies = movies.filter(
    movie => favorites.includes(movie.id)
  );

  favoriteGrid.innerHTML = favoriteMovies.length
    ? favoriteMovies.map(createMovieCard).join("")
    : '<p class="empty-message">Ҳоло филми дӯстдошта надорӣ.</p>';
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  saveFavorites();
  filterMovies();
}

function filterMovies() {
  const query = searchInput.value.toLowerCase().trim();
  const genre = genreFilter.value;

  const filtered = movies.filter(movie => {
    const matchesSearch =
      movie.title.toLowerCase().includes(query) ||
      movie.category.toLowerCase().includes(query);

    const matchesGenre =
      genre === "all" || movie.genre === genre;

    return matchesSearch && matchesGenre;
  });

  renderMovies(filtered);
}

function openMovie(id) {
  const movie = movies.find(item => item.id === id);
  if (!movie) return;

  modalImage.src = movie.image;
  modalTitle.textContent = movie.title;
  modalDescription.textContent = movie.description;
  modalDetails.textContent =
    `Соли нашр: ${movie.year} | Жанр: ${movie.category} | ⭐ ${movie.rating}`;

  document.getElementById("trailerBtn").onclick = () => {
    const url = "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(movie.trailer);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  modal.classList.add("show");
}

movieGrid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const details = event.target.closest("[data-details]");

  if (favoriteButton) {
    event.stopPropagation();
    toggleFavorite(Number(favoriteButton.dataset.favorite));
  } else if (details) {
    openMovie(Number(details.dataset.details));
  }
});

favoriteGrid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const details = event.target.closest("[data-details]");

  if (favoriteButton) {
    toggleFavorite(Number(favoriteButton.dataset.favorite));
  } else if (details) {
    openMovie(Number(details.dataset.details));
  }
});

searchInput.addEventListener("input", filterMovies);
genreFilter.addEventListener("change", filterMovies);

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
  }
});

document.getElementById("heroBtn").addEventListener("click", () => {
  window.open(
    "https://www.youtube.com/results?search_query=best+movie+trailers",
    "_blank",
    "noopener,noreferrer"
  );
});

renderMovies();
