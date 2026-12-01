
/*
  COSC 219 - Lab 9
  The only file that touches the page.
*/

// Import trail IDs
import { TRAIL_IDS } from "./api.js";

// Import functions from app.js
import { loadSome, uiState } from "./app.js";


// Collect the four state panels
const panels = {
  loading: document.getElementById("state-loading"),
  error: document.getElementById("state-error"),
  empty: document.getElementById("state-empty"),
  loaded: document.getElementById("state-loaded")
};


// Collect the results grid and Load button
const resultsGrid = document.getElementById("results");
const loadButton = document.getElementById("load-button");


// Show exactly ONE state panel
function show(state) {
  Object.entries(panels).forEach(([name, element]) => {
    element.classList.toggle("d-none", name !== state);
  });
}


// Create one trail card
function card(trail) {
  const column = document.createElement("div");

  column.className = "col";

  // Create the card shell
  column.innerHTML = `
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title"></h5>
        <p class="card-text"></p>
      </div>
    </div>
  `;

  // Add trail information safely
  column.querySelector(".card-title").textContent = trail;

  column.querySelector(".card-text").textContent =
    "Trail information loaded successfully.";

  return column;
}


// Load the trails
async function load() {

  // 1. Show loading state
  show("loading");

  try {

    // 2. Load trail data
    const result = await loadSome(TRAIL_IDS);

    // 3. Determine the page state
    const state = uiState({
      loading: false,
      error: null,
      items: result.loaded
    });

    // 4. Clear previous results
    resultsGrid.replaceChildren();

    // Render cards if trails loaded
    if (state === "loaded") {
      result.loaded.forEach(trail => {
        resultsGrid.appendChild(card(trail));
      });
    }

    // 5. Show the correct state
    show(state);

  } catch (error) {

    // Handle unexpected errors
    panels.error.textContent = error.message;

    show("error");
  }
}


// Connect the Load button
loadButton.addEventListener("click", load);


// Load automatically when the page opens
load();
