import { createBlankEntry } from "./state.js";
import { saveState } from "./storage.js";
import { renderSectionList, syncToolbarControls } from "./form.js";
import { renderPreview } from "./preview.js";

function commitChange(state) {
  saveState(state);
  renderPreview(state);
}

export function bindEvents(getState) {
  const form = document.getElementById("resume-form");

  if (form) {
    // 1. Live Form Input Delegation (updates state + preview without losing cursor focus)
    form.addEventListener("input", (event) => {
      const target = event.target;
      const state = getState();

      if (target.dataset.personal) {
        const key = target.dataset.personal;
        state.personal[key] = target.value;
        commitChange(state);
        return;
      }

      const itemCard = target.closest(".repeatable-item");
      if (itemCard && target.dataset.field) {
        const section = itemCard.dataset.section;
        const id = itemCard.dataset.id;
        const field = target.dataset.field;
        const entry = state[section]?.find((item) => item.id === id);

        if (entry) {
          entry[field] = target.value;
          commitChange(state);
        }
      }
    });

    // 2. Add & Remove Repeatable Entries Delegation
    form.addEventListener("click", (event) => {
      const addBtn = event.target.closest("[data-add-section]");
      if (addBtn) {
        const section = addBtn.dataset.addSection;
        const state = getState();
        state[section].push(createBlankEntry(section));
        renderSectionList(section, state[section]);
        commitChange(state);
        return;
      }

      const removeBtn = event.target.closest("[data-remove-section]");
      if (removeBtn) {
        const section = removeBtn.dataset.removeSection;
        const id = removeBtn.dataset.id;
        const state = getState();
        state[section] = state[section].filter((item) => item.id !== id);
        renderSectionList(section, state[section]);
        commitChange(state);
      }
    });
  }

  // 3. Template Switcher
  document.querySelectorAll("[data-template-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const state = getState();
      state.meta.template = btn.dataset.templateBtn;
      syncToolbarControls(state.meta);
      commitChange(state);
    });
  });

  // 4. Accent Color Swatches & Custom Picker
  document.querySelectorAll(".color-swatches .swatch").forEach((swatch) => {
    swatch.addEventListener("click", () => {
      const state = getState();
      state.meta.accentColor = swatch.dataset.color;
      syncToolbarControls(state.meta);
      commitChange(state);
    });
  });

  const accentPicker = document.getElementById("accent-picker");
  accentPicker?.addEventListener("input", (event) => {
    const state = getState();
    state.meta.accentColor = event.target.value;
    syncToolbarControls(state.meta);
    commitChange(state);
  });

  // 5. Font Switcher
  document.getElementById("font-select")?.addEventListener("change", (event) => {
    const state = getState();
    state.meta.fontFamily = event.target.value;
    commitChange(state);
  });

  // 6. Download / Print PDF
  document.getElementById("print-btn")?.addEventListener("click", () => {
    window.print();
  });

  // 7. Mobile Editor / Preview Tabs
  const workspace = document.querySelector(".workspace");
  const viewButtons = document.querySelectorAll("[data-view-btn]");
  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.viewBtn;
      if (workspace) {
        workspace.dataset.activeView = view;
      }
      viewButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-selected", String(isActive));
      });
    });
  });
}