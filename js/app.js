import { loadState } from "./storage.js";
import { renderAllFormSections } from "./form.js";
import { renderPreview } from "./preview.js";
import { bindEvents } from "./events.js";

let appState = loadState();

function getState() {
  return appState;
}

function init() {
  renderAllFormSections(appState);
  renderPreview(appState);
  bindEvents(getState);
}

init();