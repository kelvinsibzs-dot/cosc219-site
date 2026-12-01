
import { withState } from "./api.js";
import { jqRenderTrails } from "./jq.js";

// Collect HTML elements
const loadingPanel = document.querySelector("#loading");
const loadedPanel = document.querySelector("#loaded");
const emptyPanel = document.querySelector("#empty");
const errorPanel = document.querySelector("#error");

const resultsGrid = document.querySelector("#results");
const loadButton = document.querySelector("#load");
const errorMessage = document.querySelector("#error-message");

const searchInput = document.querySelector("#search");
const ratingSelect = document.querySelector("#rating");

let allTrails = [];

// Show exactly one state panel
function show(state) {
  loadingPanel.classList.toggle("d-none", state !== "loading");
  loadedPanel.classList.toggle("d-none", state !== "loaded");
  emptyPanel.classList.toggle("d-none", state !== "empty");
  errorPanel.classList.toggle("d-none", state !== "error");
}

// Create a Bootstrap card
function card(trail) {
  const col = document.createElement("div");
  col.className = "col";

  const cardElement = document.createElement("div");
  cardElement.className = "card h-100";

  const body = document.createElement("div");
  body.className = "card-body";

  const heading = document.createElement("h5");
  heading.className = "card-title";
  heading.textContent = trail.name;

  const distance = document.createElement("p");
  distance.className = "card-text";
  distance.textContent = `Distance: ${trail.km} km`;

  const rating = document.createElement("p");
  rating.className = "card-text";
  rating.textContent = `Difficulty: ${trail.rating}`;

  const gain = document.createElement("p");
  gain.className = "card-text";
  gain.textContent = `Elevation gain: ${trail.gain} m`;

  body.append(heading, distance, rating, gain);
  cardElement.append(body);
  col.append(cardElement);

  return col;
}

// Display filtered trails
function displayTrails(trails) {
  resultsGrid.replaceChildren();

  trails.forEach((trail) => {
    resultsGrid.append(card(trail));
  });

  show(trails.length === 0 ? "empty" : "loaded");
}

// Search and filter trails
function filterTrails() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedRating = ratingSelect.value;

  const filteredTrails = allTrails.filter((trail) => {
    const matchesName = trail.name
      .toLowerCase()
      .includes(searchText);

    const matchesRating =
      selectedRating === "all" ||
      trail.rating === selectedRating;

    return matchesName && matchesRating;
  });

  displayTrails(filteredTrails);
}

// Load trails and handle all four states
function load(url) {
  return withState(url, {
    onLoading() {
      show("loading");
    },

    onLoaded(trails) {
      allTrails = trails;

      // Display trails using jQuery
      jqRenderTrails(trails);

      // Display Bootstrap cards
      filterTrails();
    },

    onEmpty() {
      allTrails = [];
      resultsGrid.replaceChildren();

      // Clear the jQuery list
      jqRenderTrails([]);

      show("empty");
    },

    onError(message) {
      allTrails = [];
      resultsGrid.replaceChildren();

      // Clear the jQuery list
      jqRenderTrails([]);

      errorMessage.textContent = message;
      show("error");
    }
  });
}

// Load button
loadButton.addEventListener("click", () => {
  load("data/trails.json");
});

// Search by name
searchInput.addEventListener("input", filterTrails);

// Filter by rating
ratingSelect.addEventListener("change", filterTrails);

// Load trails when the page opens
load("data/trails.json");
