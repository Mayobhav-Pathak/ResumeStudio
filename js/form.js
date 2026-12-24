export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

export function syncToolbarControls(meta) {
  document.querySelectorAll("[data-template-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.templateBtn === meta.template);
  });

  document.querySelectorAll(".color-swatches .swatch").forEach((swatch) => {
    swatch.classList.toggle(
      "active",
      swatch.dataset.color.toLowerCase() === meta.accentColor.toLowerCase()
    );
  });

  const picker = document.getElementById("accent-picker");
  if (picker) picker.value = meta.accentColor;

  const fontSelect = document.getElementById("font-select");
  if (fontSelect) fontSelect.value = meta.fontFamily || "roboto";
}

export function populatePersonalFields(personal) {
  Object.entries(personal).forEach(([key, value]) => {
    const input = document.querySelector(`[data-personal="${key}"]`);
    if (input) input.value = value ?? "";
  });
}

function renderEducationItem(item, index) {
  return `
    <div class="repeatable-item" data-section="education" data-id="${escapeAttr(item.id)}">
      <div class="repeatable-item-top">
        <span class="item-index-label">Education #${index + 1}</span>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-remove-section="education" data-id="${escapeAttr(item.id)}">Remove</button>
      </div>
      <div class="form-grid">
        <div class="field field-full">
          <label>Degree / Program</label>
          <input type="text" data-field="degree" value="${escapeAttr(item.degree)}" placeholder="e.g., B.Tech in Computer Science" />
        </div>
        <div class="field">
          <label>Institution</label>
          <input type="text" data-field="institution" value="${escapeAttr(item.institution)}" placeholder="University / College Name" />
        </div>
        <div class="field">
          <label>Location</label>
          <input type="text" data-field="location" value="${escapeAttr(item.location)}" placeholder="City, Country" />
        </div>
        <div class="field">
          <label>Start Date</label>
          <input type="text" data-field="startDate" value="${escapeAttr(item.startDate)}" placeholder="2024" />
        </div>
        <div class="field">
          <label>End Date</label>
          <input type="text" data-field="endDate" value="${escapeAttr(item.endDate)}" placeholder="2028 or Present" />
        </div>
        <div class="field field-full">
          <label>CGPA / Percentage / Honors</label>
          <input type="text" data-field="score" value="${escapeAttr(item.score)}" placeholder="e.g., CGPA: 8.9 / 10" />
        </div>
      </div>
    </div>
  `;
}

function renderExperienceItem(item, index) {
  return `
    <div class="repeatable-item" data-section="experience" data-id="${escapeAttr(item.id)}">
      <div class="repeatable-item-top">
        <span class="item-index-label">Experience #${index + 1}</span>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-remove-section="experience" data-id="${escapeAttr(item.id)}">Remove</button>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>Role / Job Title</label>
          <input type="text" data-field="role" value="${escapeAttr(item.role)}" placeholder="e.g., Frontend Developer Intern" />
        </div>
        <div class="field">
          <label>Company / Organization</label>
          <input type="text" data-field="company" value="${escapeAttr(item.company)}" placeholder="Company Name" />
        </div>
        <div class="field">
          <label>Location</label>
          <input type="text" data-field="location" value="${escapeAttr(item.location)}" placeholder="City or Remote" />
        </div>
        <div class="field">
          <label>Start Date</label>
          <input type="text" data-field="startDate" value="${escapeAttr(item.startDate)}" placeholder="May 2026" />
        </div>
        <div class="field">
          <label>End Date</label>
          <input type="text" data-field="endDate" value="${escapeAttr(item.endDate)}" placeholder="Jul 2026 or Present" />
        </div>
        <div class="field field-full">
          <label>Key Responsibilities & Achievements (one bullet per line)</label>
          <textarea rows="3" data-field="highlights" placeholder="Built feature X using Y...&#10;Improved performance by Z%...">${escapeHtml(item.highlights)}</textarea>
        </div>
      </div>
    </div>
  `;
}

function renderProjectItem(item, index) {
  return `
    <div class="repeatable-item" data-section="projects" data-id="${escapeAttr(item.id)}">
      <div class="repeatable-item-top">
        <span class="item-index-label">Project #${index + 1}</span>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-remove-section="projects" data-id="${escapeAttr(item.id)}">Remove</button>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>Project Name</label>
          <input type="text" data-field="name" value="${escapeAttr(item.name)}" placeholder="e.g., ResumeStudio" />
        </div>
        <div class="field">
          <label>Project / Repo Link</label>
          <input type="text" data-field="link" value="${escapeAttr(item.link)}" placeholder="github.com/user/repo" />
        </div>
        <div class="field field-full">
          <label>Tech Stack</label>
          <input type="text" data-field="techStack" value="${escapeAttr(item.techStack)}" placeholder="HTML, CSS, JavaScript" />
        </div>
        <div class="field field-full">
          <label>Description & Impact (one bullet per line)</label>
          <textarea rows="2" data-field="description" placeholder="Describe what it does and your impact...">${escapeHtml(item.description)}</textarea>
        </div>
      </div>
    </div>
  `;
}

function renderSkillItem(item, index) {
  return `
    <div class="repeatable-item" data-section="skills" data-id="${escapeAttr(item.id)}">
      <div class="repeatable-item-top">
        <span class="item-index-label">Skill Group #${index + 1}</span>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-remove-section="skills" data-id="${escapeAttr(item.id)}">Remove</button>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>Category</label>
          <input type="text" data-field="category" value="${escapeAttr(item.category)}" placeholder="e.g., Languages" />
        </div>
        <div class="field">
          <label>Skills (comma-separated)</label>
          <input type="text" data-field="items" value="${escapeAttr(item.items)}" placeholder="C++, Python, JavaScript, SQL" />
        </div>
      </div>
    </div>
  `;
}

function renderAchievementItem(item, index) {
  return `
    <div class="repeatable-item" data-section="achievements" data-id="${escapeAttr(item.id)}">
      <div class="repeatable-item-top">
        <span class="item-index-label">Achievement #${index + 1}</span>
        <button type="button" class="btn btn-danger-ghost btn-sm" data-remove-section="achievements" data-id="${escapeAttr(item.id)}">Remove</button>
      </div>
      <div class="form-grid">
        <div class="field field-full">
          <label>Title / Award</label>
          <input type="text" data-field="title" value="${escapeAttr(item.title)}" placeholder="e.g., Hackathon Winner" />
        </div>
        <div class="field field-full">
          <label>Details</label>
          <textarea rows="2" data-field="details" placeholder="Briefly describe the achievement...">${escapeHtml(item.details)}</textarea>
        </div>
      </div>
    </div>
  `;
}

const SECTION_LIST_IDS = {
  education: "education-list",
  experience: "experience-list",
  projects: "projects-list",
  skills: "skills-list",
  achievements: "achievement-list",
};

export function renderSectionList(section, items) {
  const containerId = SECTION_LIST_IDS[section] || `${section}-list`;
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!items || items.length === 0) {
    container.innerHTML = `<p class="empty-hint">No entries yet. Click "+ Add" above to include this section.</p>`;
    return;
  }

  const rendererMap = {
    education: renderEducationItem,
    experience: renderExperienceItem,
    projects: renderProjectItem,
    skills: renderSkillItem,
    achievements: renderAchievementItem,
  };

  const renderFn = rendererMap[section];
  if (!renderFn) return;
  container.innerHTML = items.map((item, idx) => renderFn(item, idx)).join("");
}

export function renderAllFormSections(state) {
  syncToolbarControls(state.meta);
  populatePersonalFields(state.personal);
  renderSectionList("education", state.education);
  renderSectionList("experience", state.experience);
  renderSectionList("projects", state.projects);
  renderSectionList("skills", state.skills);
  renderSectionList("achievements", state.achievements);
}