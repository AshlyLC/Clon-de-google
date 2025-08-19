const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const luckyButton = document.getElementById('luckyButton');

function search() {
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
}

function luckySearch() {
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = `https://es.wikipedia.org/wiki/${encodeURIComponent(query)}`;
  }
}

searchInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    search();
  }
});

searchButton.addEventListener('click', search);
luckyButton.addEventListener('click', luckySearch);