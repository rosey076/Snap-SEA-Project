/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */

let favorites = [];
let favoritesOnly = false;

const songs = [
  {
    title: "Ditto",
    artist: "NewJeans",
    country: "South Korea",
    genre: "K-pop",
    mood: "Calm",
    year: 2022,
    language: "Korean",
    duration: "3:05",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/c/c6/NewJeans_-_Ditto.png",
    listenURL: "https://www.youtube.com/watch?v=pSUydWEqKwE"
  },
  {
    title: "Supernova",
    artist: "aespa",
    country: "South Korea",
    genre: "K-pop",
    mood: "Energetic",
    year: 2024,
    language: "Korean",
    duration: "2:58",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/3/31/Aespa_-_Supernova.png",
    listenURL: "https://www.youtube.com/watch?v=phuiiNCxRMg"
  },
  {
    title: "Through the Night",
    artist: "IU",
    country: "South Korea",
    genre: "Ballad",
    mood: "Emotional",
    year: 2017,
    language: "Korean",
    duration: "4:13",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/7/76/IU_-_Through_the_Night.png",
    listenURL: "https://www.youtube.com/watch?v=BzYnNdJhZQw"
  },
  {
    title: "Standing Next to You",
    artist: "Jungkook",
    country: "South Korea",
    genre: "Pop",
    mood: "Energetic",
    year: 2023,
    language: "English",
    duration: "3:26",
    imageURL: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Jungkook_-_Standing_Next_to_You.png",
    listenURL: "https://www.youtube.com/watch?v=UNo0TG9LwwI"
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    country: "Canada",
    genre: "Pop",
    mood: "Night Drive",
    year: 2020,
    language: "English",
    duration: "3:20",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png",
    listenURL: "https://www.youtube.com/watch?v=4NRXx6U8ABQ"
  },
  {
    title: "Cruel Summer",
    artist: "Taylor Swift",
    country: "United States",
    genre: "Pop",
    mood: "Energetic",
    year: 2019,
    language: "English",
    duration: "2:58",
    imageURL: "https://m.media-amazon.com/images/I/41eqMwm5L2L._UXNaN_FMjpg_QL85_.jpg",
    listenURL: "https://www.youtube.com/watch?v=ic8j13piAhQ"
  },
  {
    title: "Saturn",
    artist: "SZA",
    country: "United States",
    genre: "R&B",
    mood: "Reflective",
    year: 2024,
    language: "English",
    duration: "3:06",
    imageURL: "https://eastlansingportrait.com/wp-content/uploads/2025/02/LANA-album-cover.jpeg",
    listenURL: "https://www.youtube.com/watch?v=V2G8ESoDXm8"
  },
  {
    title: "Birds of a Feather",
    artist: "Billie Eilish",
    country: "United States",
    genre: "Pop",
    mood: "Romantic",
    year: 2024,
    language: "English",
    duration: "3:30",
    imageURL: "https://m.media-amazon.com/images/I/31y-Z+mtFuL._UXNaN_FMjpg_QL85_.jpg",
    listenURL: "https://www.youtube.com/watch?v=V9PVRfjEBTI"
  },
  {
    title: "Golden",
    artist: "Harry Styles",
    country: "United Kingdom",
    genre: "Pop",
    mood: "Sunny",
    year: 2019,
    language: "English",
    duration: "3:28",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/c/ce/Harry_Styles_-_Golden.png",
    listenURL: "https://www.youtube.com/watch?v=P3cffdsEXXw"
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    country: "United Kingdom",
    genre: "Pop",
    mood: "Reflective",
    year: 2022,
    language: "English",
    duration: "2:47",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/f/ff/Harry_Styles_-_As_It_Was.png",
    listenURL: "https://www.youtube.com/watch?v=H5v3kku4y6Q"
  },
  {
    title: "Idol",
    artist: "YOASOBI",
    country: "Japan",
    genre: "J-pop",
    mood: "Energetic",
    year: 2023,
    language: "Japanese",
    duration: "3:33",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/a/ac/Idol_%28Yoasobi_song%29.png",
    listenURL: "https://www.youtube.com/watch?v=ZRtdQ81jPUQ"
  },
  {
    title: "Shinunoga E-Wa",
    artist: "Fujii Kaze",
    country: "Japan",
    genre: "J-pop",
    mood: "Emotional",
    year: 2020,
    language: "Japanese",
    duration: "3:05",
    imageURL: "https://cdn-images.dzcdn.net/images/cover/8ac32b2df291eb60249da046aae17df3/1900x1900-000000-80-0-0.jpg",
    listenURL: "https://www.youtube.com/watch?v=lRVJuPI5IXI"
  },
  {
    title: "Hips Don't Lie",
    artist: "Shakira",
    country: "Colombia",
    genre: "Latin Pop",
    mood: "Party",
    year: 2006,
    language: "English",
    duration: "3:38",
    imageURL: "https://m.media-amazon.com/images/I/41N4ZTNAMAL._UF1000,1000_QL80_.jpg",
    listenURL: "https://www.youtube.com/watch?v=DUT5rEU6pqM"
  },
  {
    title: "Calm Down",
    artist: "Rema",
    country: "Nigeria",
    genre: "Afrobeats",
    mood: "Chill",
    year: 2022,
    language: "English",
    duration: "3:39",
    imageURL: "https://upload.wikimedia.org/wikipedia/en/b/b1/Rema_-_Calm_Down.png",
    listenURL: "https://www.youtube.com/watch?v=WcIcVapfqXw"
  },
  {
    title: "Water",
    artist: "Tyla",
    country: "South Africa",
    genre: "Pop",
    mood: "Chill",
    year: 2023,
    language: "English",
    duration: "3:20",
    imageURL: "https://m.media-amazon.com/images/I/51Yjw+5H-oL._UXNaN_FMjpg_QL85_.jpg",
    listenURL: "https://www.youtube.com/watch?v=XoiOOiuH8iI"
  }
];

const searchInput = document.getElementById("searchInput");
const countryFilter = document.getElementById("countryFilter");
const moodFilter = document.getElementById("moodFilter");
const sortFilter = document.getElementById("sortFilter");
const resultsCount = document.getElementById("resultsCount");
const favoritesCount = document.getElementById("favoritesCount");
const surpriseBtn = document.getElementById("surpriseBtn");
const resetBtn = document.getElementById("resetBtn");
const featuredSong = document.getElementById("featuredSong");
const favoritesOnlyBtn = document.getElementById("favoritesOnlyBtn");

function createOptions(selectElement, values) {
  const uniqueValues = [...new Set(values)].sort();

  uniqueValues.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    selectElement.appendChild(option);
  });
}

function updateFavoritesCount() {
  favoritesCount.textContent = `🤍: ${favorites.length}`;
}


function populateFilters() {
  createOptions(countryFilter, songs.map((song) => song.country));
  createOptions(moodFilter, songs.map((song) => song.mood));
}

function getFilteredSongs() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedCountry = countryFilter.value;
  const selectedMood = moodFilter.value;
  const selectedSort = sortFilter.value;

  let filteredSongs = songs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(searchValue) ||
      song.artist.toLowerCase().includes(searchValue);

    const matchesCountry =
      selectedCountry === "All" || song.country === selectedCountry;

    const matchesMood =
      selectedMood === "All" || song.mood === selectedMood;
    
    const matchesFavorites = !favoritesOnly || favorites.includes(song.title);

    return matchesSearch && matchesCountry && matchesMood && matchesFavorites;
  });

  if (selectedSort === "title-asc") {
    filteredSongs.sort((a, b) => a.title.localeCompare(b.title));
  } else if (selectedSort === "year-desc") {
    filteredSongs.sort((a, b) => b.year - a.year);
  } else if (selectedSort === "year-asc") {
    filteredSongs.sort((a, b) => a.year - b.year);
  } else if (selectedSort === "country-asc") {
    filteredSongs.sort((a, b) => a.country.localeCompare(b.country));
  }

  return filteredSongs;
}


function toggleFavoritesOnly() {
  favoritesOnly = !favoritesOnly;

  if (favoritesOnly) {
    favoritesOnlyBtn.textContent = "Showing Favorites";
  } else {
    favoritesOnlyBtn.textContent = "Show Favorites";
  }

  applyFilters();
}


function updateResultsCount(count) {
  resultsCount.textContent = `Showing ${count} song${count === 1 ? "" : "s"}`;
}

function createCard(song) {
  const template = document.getElementById("card-template");
  const card = template.cloneNode(true);

  card.classList.remove("template-card");
  card.removeAttribute("id");

  card.querySelector(".card-image").src = song.imageURL;
  card.querySelector(".card-image").alt = `${song.title} cover art`;
  card.querySelector(".country-badge").textContent = song.country;
  card.querySelector(".genre-badge").textContent = song.genre;
  card.querySelector(".song-title").textContent = song.title;
  card.querySelector(".artist-name").textContent = song.artist;
  card.querySelector(".song-country").textContent = song.country;
  card.querySelector(".song-genre").textContent = song.genre;
  card.querySelector(".song-mood").textContent = song.mood;
  card.querySelector(".song-year").textContent = song.year;
  card.querySelector(".song-language").textContent = song.language;
  card.querySelector(".song-duration").textContent = song.duration;
  card.querySelector(".listen-link").href = song.listenURL;

  const favoriteBtn = card.querySelector(".favorite-btn");

if (favorites.includes(song.title)) {
  favoriteBtn.textContent = "❤️";
}

favoriteBtn.addEventListener("click", () => {
  if (favorites.includes(song.title)) {
    favorites = favorites.filter((title) => title !== song.title);
    favoriteBtn.textContent = "♡";
  } else {
    favorites.push(song.title);
    favoriteBtn.textContent = "❤️";
  }

  updateFavoritesCount();
  applyFilters();
});
  return card;
}

function displaySongs(songList) {
  const container = document.getElementById("card-container");
  container.innerHTML = "";

  if (songList.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No songs found</h3>
        <p>Try a different search or filter combination.</p>
      </div>
    `;
    updateResultsCount(0);
    return;
  }

  songList.forEach((song) => {
    const card = createCard(song);
    container.appendChild(card);
  });

  updateResultsCount(songList.length);
}

function applyFilters() {
  const filteredSongs = getFilteredSongs();
  displaySongs(filteredSongs);
}

function showSurpriseSong() {
  const filteredSongs = getFilteredSongs();

  if (filteredSongs.length === 0) {
    featuredSong.classList.remove("hidden");
    featuredSong.innerHTML = `
      <h2>No surprise available</h2>
      <p>Try broadening your filters first.</p>
    `;
    return;
  }

  const randomIndex = Math.floor(Math.random() * filteredSongs.length);
  const song = filteredSongs[randomIndex];

  featuredSong.classList.remove("hidden");
  featuredSong.innerHTML = `
    <p class="featured-label">Global Pick</p>
    <h2>${song.title} — ${song.artist}</h2>
    <p>${song.country} • ${song.genre} • ${song.mood}</p>
    <a href="${song.listenURL}" target="_blank" rel="noopener noreferrer">Listen Now</a>
  `;
}

function resetControls() {
  searchInput.value = "";
  countryFilter.value = "All";
  moodFilter.value = "All";
  sortFilter.value = "default";
  favoritesOnly = false;
  favoritesOnlyBtn.textContent = "Show Favorites";
  featuredSong.classList.add("hidden");
  applyFilters();
}

document.addEventListener("DOMContentLoaded", () => {
  populateFilters();
  displaySongs(songs);
  updateFavoritesCount();

  searchInput.addEventListener("input", applyFilters);
  countryFilter.addEventListener("change", applyFilters);
  moodFilter.addEventListener("change", applyFilters);
  sortFilter.addEventListener("change", applyFilters);
  surpriseBtn.addEventListener("click", showSurpriseSong);
  favoritesOnlyBtn.addEventListener("click", toggleFavoritesOnly);
  resetBtn.addEventListener("click", resetControls);
});
