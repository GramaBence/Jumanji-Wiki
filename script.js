// 1. Mobilmenü – a CSS collapsed osztályát kapcsoljuk ki és be.
const menuButton = document.querySelector("#menu-button");
const navLinks = document.querySelector("#nav-links");
navLinks.classList.add("collapsed");
menuButton.addEventListener("click", () => {
  const collapsed = navLinks.classList.toggle("collapsed");
  menuButton.setAttribute("aria-expanded", String(!collapsed));
});

// 2. Keresés: az ékezetek nem számítanak (például 'jumanji', 'szereplok').
function normal(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
const search = document.querySelector("#wiki-search");
const results = document.querySelector("#search-results");
const base = document.body.dataset.root;
function closeSearch() {
  results.hidden = true;
  search.setAttribute("aria-expanded", "false");
}
function showResults() {
  results.replaceChildren();
  const query = normal(search.value.trim());
  if (!query) { closeSearch(); return; }
  const terms = query.split(/\s+/);
  const hits = wikiIndex.filter(item => {
    const haystack = normal(item.title + " " + item.cat + " " + item.era + " " + item.text);
    return terms.every(term => haystack.includes(term));
  });
  hits.sort((a, b) => Number(normal(b.title).includes(query)) - Number(normal(a.title).includes(query)));
  hits.slice(0, 10).forEach(item => {
    const link = document.createElement("a");
    link.href = base + item.href;
    link.textContent = item.title;
    const detail = document.createElement("small");
    detail.textContent = item.cat + (item.era ? " · " + item.era : "");
    link.append(detail);
    results.append(link);
  });
  if (!hits.length) {
    const message = document.createElement("p");
    message.textContent = "Nincs találat.";
    results.append(message);
  }
  results.hidden = false;
  search.setAttribute("aria-expanded", "true");
}
search.addEventListener("input", showResults);
search.addEventListener("focus", showResults);
search.addEventListener("keydown", event => {
  if (event.key === "Escape") closeSearch();
  if (event.key === "Enter" || event.key === "ArrowDown") {
    const first = results.querySelector("a");
    if (first && !results.hidden) {
      event.preventDefault();
      if (event.key === "Enter") first.click();
      else first.focus();
    }
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".search-wrap")) closeSearch();
});
results.addEventListener("keydown", event => {
  if (event.key === "Escape") { closeSearch(); search.focus(); closeSearch(); }
});

// 3. Kategóriaszűrő: csak a megfelelő HTML kártyákat mutatjuk.
const catalogSearch = document.querySelector("#catalog-search");
const eraSelect = document.querySelector("#era-select");
if (catalogSearch && eraSelect) {
  const cards = document.querySelectorAll("[data-entry]");
  function filterCatalog() {
    const query = normal(catalogSearch.value.trim());
    let count = 0;
    cards.forEach(card => {
      const match = normal(card.dataset.search).includes(query) &&
        (!eraSelect.value || card.dataset.era === eraSelect.value);
      card.hidden = !match;
      if (match) count++;
    });
    document.querySelector("#catalog-count").textContent = count + " szócikk";
    document.querySelector("#empty-catalog").hidden = count !== 0;
  }
  catalogSearch.addEventListener("input", filterCatalog);
  eraSelect.addEventListener("change", filterCatalog);
}

// 4. Vélemények: a localStorage a saját eszközön őrzi az adatokat.
const reviewForm = document.querySelector("#review-form");
if (reviewForm) {
  const film = document.querySelector("#review-film");
  const rating = document.querySelector("#review-rating");
  const name = document.querySelector("#review-name");
  const review = document.querySelector("#review-text");
  const status = document.querySelector("#review-status");
  const list = document.querySelector("#review-list");
  const key = "jumanji-wiki-reviews-v3";
  let reviews = [];
  let storageAvailable = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(saved)) reviews = saved.filter(item => item && typeof item.text === "string" && typeof item.film === "string" && Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5);
  } catch {
    storageAvailable = false;
    status.textContent = "A böngésző nem engedi a tartós mentést. Az adatok csak ezen a lapon maradnak.";
  }
  function save() {
    try {
      if (!storageAvailable) return false;
      localStorage.setItem(key, JSON.stringify(reviews));
      return true;
    } catch { storageAvailable = false; return false; }
  }
  function showReviews() {
    list.replaceChildren();
    if (!reviews.length) {
      const p = document.createElement("p");
      p.textContent = "Még nincs bejegyzés.";
      list.append(p);
    }
    reviews.forEach((item, index) => {
      const article = document.createElement("article");
      article.className = "saved-review";
      const title = document.createElement("h4");
      const movie = wikiIndex.find(entry => entry.href === "cikkek/" + item.film + ".html");
      title.textContent = (movie ? movie.title : item.film) + " · " + item.rating + "/5";
      const author = document.createElement("p");
      author.className = "meta";
      author.textContent = (item.name || "Rajongó") + " · " + (item.date || "");
      const text = document.createElement("p");
      text.textContent = item.text; // Nem HTML: felhasználói szövegből nem fut le kód.
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Törlés";
      remove.addEventListener("click", () => {
        reviews.splice(index, 1);
        const persisted = save();
        status.textContent = persisted ? "Vélemény törölve." : "Törölve a jelenlegi lapon.";
        showReviews();
      });
      article.append(title, author, text, remove);
      list.append(article);
    });
  }
  function chooseFilm(slug) {
    if (Array.from(film.options).some(option => option.value === slug)) film.value = slug;
  }
  chooseFilm(new URLSearchParams(location.search).get("film"));
  document.querySelectorAll(".rate-link").forEach(link => link.addEventListener("click", () => chooseFilm(link.dataset.film)));
  reviewForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!review.value.trim() || !rating.value) { status.textContent = "Adj meg szöveget és értékelést."; return; }
    reviews.unshift({film: film.value, rating: Number(rating.value), name: name.value.trim(), text: review.value.trim(), date: new Date().toLocaleDateString("hu-HU")});
    const persisted = save();
    status.textContent = persisted ? "Vélemény elmentve ezen az eszközön." : "Vélemény hozzáadva, de tartós mentés nem lehetséges.";
    review.value = "";
    rating.value = "";
    showReviews();
  });
  showReviews();
}
