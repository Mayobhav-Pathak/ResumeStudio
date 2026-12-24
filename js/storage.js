import { createEmptyState } from "./state.js";

const STORAGE_KEY = "resumestudio_v1_state";

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createEmptyState();
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.personal || !parsed.meta) {
      return createEmptyState();
    }
    if (!Array.isArray(parsed.achievements)) {
      parsed.achievements = [];
    }
    return parsed;
  } catch (err) {
    console.warn("Could not read saved resume state:", err);
    return createEmptyState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Could not save resume state:", err);
  }
}