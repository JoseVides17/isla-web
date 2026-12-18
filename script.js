const filterButtons = document.querySelectorAll(".filter-chip");
const searchInput = document.querySelector("#destination-search");
const cards = [...document.querySelectorAll(".destination-card")];
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");

let activeCategory = "all";

function updateDestinations() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = card.dataset.name.toLocaleLowerCase("es").includes(query);
    const isVisible = matchesCategory && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "lugar" : "lugares"}`;
  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    filterButtons.forEach((filter) => {
      const isSelected = filter === button;
      filter.classList.toggle("selected", isSelected);
      filter.setAttribute("aria-pressed", String(isSelected));
    });
    updateDestinations();
  });
});

searchInput.addEventListener("input", updateDestinations);

document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(isSaved));
    button.textContent = isSaved ? "♥" : "♡";
    button.setAttribute("aria-label", `${isSaved ? "Quitar de guardados" : "Guardar"} ${button.closest(".destination-card").querySelector("h3").textContent}`);
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    updateDestinations();
    searchInput.blur();
  }
});
