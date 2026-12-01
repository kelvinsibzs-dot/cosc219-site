
/*
  COSC 219 - Lab 9 - api.js
  PROVIDED. Do not change this file.

  A pretend server. Every call takes 150ms and may fail.
*/

const TRAILS = {
  knox: {
    id: "knox",
    name: "Knox Mountain",
    km: 2.8,
    rating: "moderate"
  },

  myra: {
    id: "myra",
    name: "Myra Canyon",
    km: 12.0,
    rating: "easy"
  },

  bear: {
    id: "bear",
    name: "Bear Creek",
    km: 5.5,
    rating: "moderate"
  },

  pincushion: {
    id: "pincushion",
    name: "Pincushion Peak",
    km: 4.0,
    rating: "hard"
  }
};

// Available trail IDs
export const TRAIL_IDS = [
  "knox",
  "myra",
  "bear",
  "pincushion"
];

// Wait for a specified time
export function delay(ms) {
  return new Promise((resolve) =>
    setTimeout(resolve, ms)
  );
}

// Retrieve a trail
export async function fetchTrail(id) {
  await delay(150);

  const trail = TRAILS[id];

  if (!trail) {
    throw new Error(`No trail with id "${id}"`);
  }

  return { ...trail };
}

// Simulate a server failure
export async function fetchBroken() {
  await delay(150);

  throw new Error("The server is having a bad day");
}
