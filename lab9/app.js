
/*
  COSC 219 - Lab 9
  The asynchronous half. No DOM in this file.
*/

import { fetchTrail, delay } from "./api.js";

// 1. getTrailName(id)
export async function getTrailName(id) {
  const trail = await fetchTrail(id);
  return trail.name;
}


// 2. getTrailNames(ids)
export async function getTrailNames(ids) {
  const promises = ids.map(id => fetchTrail(id));

  const trails = await Promise.all(promises);

  return trails.map(trail => trail.name);
}


// 3. getTrailSafe(id)
export async function getTrailSafe(id) {
  try {
    const trail = await fetchTrail(id);
    return trail;
  } catch (error) {
    return null;
  }
}


// 4. loadSome(ids)
export async function loadSome(ids) {
  const promises = ids.map(id => fetchTrail(id));

  const results = await Promise.allSettled(promises);

  const loaded = results
    .filter(result => result.status === "fulfilled")
    .map(result => result.value.name);

  const failed = results.filter(
    result => result.status === "rejected"
  ).length;

  return { loaded, failed };
}


// 5. withTimeout(promise, ms)
export async function withTimeout(promise, ms) {
  const timeout = delay(ms).then(() => {
    throw new Error("Timed out");
  });

  return Promise.race([promise, timeout]);
}


// 6. uiState({ loading, error, items })
export function uiState({ loading, error, items }) {

  if (loading) {
    return "loading";
  }

  if (error) {
    return "error";
  }

  if (!items || items.length === 0) {
    return "empty";
  }

  return "loaded";
}
