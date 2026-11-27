const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".anime-card");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");

let activeFilter = "all";

function updateCards() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
    const matchesSearch = card.dataset.title.toLowerCase().includes(query);
    const visible = matchesFilter && matchesSearch;
    card.classList.toggle("hidden", !visible);
    if (visible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateCards();
  });
});

searchInput.addEventListener("input", updateCards);

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.classList.toggle("selected");
    button.textContent = selected ? "♥" : "♡";
  });
});

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

const search = document.querySelector(".search");
search.addEventListener("click", () => {
  if (window.innerWidth <= 600) search.classList.add("open");
});
