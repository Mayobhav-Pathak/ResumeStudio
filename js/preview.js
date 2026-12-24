import { escapeHtml } from "./form.js";

function formatDateRange(start, end) {
  const s = (start || "").trim();
  const e = (end || "").trim();
  if (s && e) return `${escapeHtml(s)} – ${escapeHtml(e)}`;
  return escapeHtml(s || e);
}

function renderBullets(text) {
  const lines = (text || "")
    .split("\n")
    .map((line) => line.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);

  if (lines.length === 0) return "";
  return `<ul class="res-bullets">${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`;
}

function safeHref(raw) {
  const val = (raw || "").trim();
  if (!val) return "";
  if (/^https?:\/\//i.test(val)) return val;
  if (/^[a-z][a-z0-9+.-]*:/i.test(val)) return "";
  return `https://${val}`;
}

function displayUrl(raw) {
  return (raw || "").trim().replace(/^https?:\/\/(www\.)?/i, "").replace(/\/+$/, "");
}

function renderContactLine(parts) {
  if (!parts.length) return "";
  return `<div class="res-contact-line">${parts.join('<span class="res-sep">|</span>')}</div>`;
}

function renderHeader(personal, isClassic) {
  const name = (personal.name || "").trim() || "Your Full Name";
  const headline = (personal.role || "").trim();

  if (isClassic) {
    const line1 = [];
    const mail = (personal.mail || "").trim();
    const phno = (personal.phno || "").trim();
    const location = (personal.location || "").trim();

    if (mail) {
      line1.push(`<a href="mailto:${escapeHtml(mail)}">${escapeHtml(mail)}</a>`);
    }
    if (phno) line1.push(`<span>${escapeHtml(phno)}</span>`);
    if (location) line1.push(`<span>${escapeHtml(location)}</span>`);

    const line2 = [];
    [personal.portfolio, personal.github, personal.linkedin].forEach((raw) => {
      const trimmed = (raw || "").trim();
      if (!trimmed) return;
      const href = safeHref(trimmed);
      const label = displayUrl(trimmed) || trimmed;
      line2.push(
        href
          ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`
          : `<span>${escapeHtml(label)}</span>`
      );
    });

    return `
      <header class="res-header">
        <h2 class="res-name">${escapeHtml(name)}</h2>
        ${headline ? `<p class="res-headline">${escapeHtml(headline)}</p>` : ""}
        ${renderContactLine(line1)}
        ${renderContactLine(line2)}
      </header>
    `;
  }

  const contacts = [];
  const mail = (personal.mail || "").trim();
  const phno = (personal.phno || "").trim();
  const location = (personal.location || "").trim();

  if (mail) {
    contacts.push(
      `<span class="res-contact-item"><a href="mailto:${escapeHtml(mail)}">${escapeHtml(mail)}</a></span>`
    );
  }
  if (phno) {
    contacts.push(`<span class="res-contact-item">${escapeHtml(phno)}</span>`);
  }
  if (location) {
    contacts.push(`<span class="res-contact-item">${escapeHtml(location)}</span>`);
  }
  [personal.portfolio, personal.github, personal.linkedin].forEach((raw) => {
    const trimmed = (raw || "").trim();
    if (!trimmed) return;
    const href = safeHref(trimmed);
    const label = displayUrl(trimmed) || trimmed;
    contacts.push(
      href
        ? `<span class="res-contact-item"><a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)}</a></span>`
        : `<span class="res-contact-item">${escapeHtml(label)}</span>`
    );
  });

  return `
    <header class="res-header">
      <h2 class="res-name">${escapeHtml(name)}</h2>
      ${headline ? `<p class="res-headline">${escapeHtml(headline)}</p>` : ""}
      ${contacts.length ? `<div class="res-contact-list">${contacts.join("")}</div>` : ""}
    </header>
  `;
}

function renderSummarySection(summary) {
  const text = (summary || "").trim();
  if (!text) return "";
  return `
    <section class="res-section">
      <h3 class="res-section-title">Summary</h3>
      <p class="res-summary">${escapeHtml(text)}</p>
    </section>
  `;
}

function renderExperienceSection(experience) {
  const valid = experience.filter(
    (e) => e.role.trim() || e.company.trim() || e.highlights.trim()
  );
  if (valid.length === 0) return "";

  return `
    <section class="res-section">
      <h3 class="res-section-title">Experience</h3>
      ${valid
        .map((item) => {
          const titleLine = [item.role.trim(), item.company.trim()]
            .filter(Boolean)
            .map(escapeHtml)
            .join(" — ");
          const dateLine = formatDateRange(item.startDate, item.endDate);
          const loc = item.location.trim();

          return `
            <div class="res-entry">
              <div class="res-entry-header">
                <span class="res-entry-title">${titleLine || "Role"}</span>
                ${dateLine ? `<span class="res-entry-date">${dateLine}</span>` : ""}
              </div>
              ${loc ? `<div class="res-entry-sub"><span>${escapeHtml(loc)}</span></div>` : ""}
              ${renderBullets(item.highlights)}
            </div>
          `;
        })
        .join("")}
    </section>
  `;
}

function renderProjectsSection(projects, isClassic) {
  const valid = projects.filter(
    (p) => p.name.trim() || p.techStack.trim() || p.description.trim()
  );
  if (valid.length === 0) return "";

  return `
    <section class="res-section">
      <h3 class="res-section-title">Projects</h3>
      ${valid
        .map((item) => {
          const name = item.name.trim() || "Project";
          const link = item.link.trim();
          const tech = item.techStack.trim();

          if (isClassic) {
            const href = safeHref(link);
            const label = displayUrl(link) || link;
            const linkHtml = link
              ? href
                ? `<div class="res-entry-sub"><a href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)}</a></div>`
                : `<div class="res-entry-sub"><span>${escapeHtml(label)}</span></div>`
              : "";

            return `
              <div class="res-entry">
                <div class="res-entry-header">
                  <span class="res-entry-title">${escapeHtml(name)}</span>
                  ${tech ? `<span class="res-entry-date">${escapeHtml(tech)}</span>` : ""}
                </div>
                ${linkHtml}
                ${renderBullets(item.description)}
              </div>
            `;
          }

          const modernHref = safeHref(link);
          const modernLinkLabel = displayUrl(link) || link;
          const modernLinkHtml = link
            ? modernHref
              ? `<span class="res-entry-date"><a href="${escapeHtml(modernHref)}" target="_blank" rel="noopener">${escapeHtml(modernLinkLabel)}</a></span>`
              : `<span class="res-entry-date">${escapeHtml(modernLinkLabel)}</span>`
            : "";

          return `
            <div class="res-entry">
              <div class="res-entry-header">
                <span class="res-entry-title">${escapeHtml(name)}</span>
                ${modernLinkHtml}
              </div>
              ${tech ? `<div class="res-entry-tech">${escapeHtml(tech)}</div>` : ""}
              ${renderBullets(item.description)}
            </div>
          `;
        })
        .join("")}
    </section>
  `;
}

function renderEducationSection(education, isClassic) {
  const valid = education.filter(
    (ed) => ed.degree.trim() || ed.institution.trim() || ed.score.trim()
  );
  if (valid.length === 0) return "";

  return `
    <section class="res-section">
      <h3 class="res-section-title">Education</h3>
      ${valid
        .map((item) => {
          const degree = item.degree.trim();
          const institution = item.institution.trim();
          const location = item.location.trim();
          const score = item.score.trim();
          const dateLine = formatDateRange(item.startDate, item.endDate);

          if (isClassic) {
            return `
              <div class="res-entry">
                <div class="res-entry-header">
                  <span class="res-entry-title">${escapeHtml(institution || degree || "Institution")}</span>
                  ${dateLine ? `<span class="res-entry-date">${dateLine}</span>` : ""}
                </div>
                ${
                  (institution && degree) || location
                    ? `<div class="res-entry-sub">
                        <span>${escapeHtml(institution ? degree : "")}</span>
                        ${location ? `<span>${escapeHtml(location)}</span>` : ""}
                      </div>`
                    : ""
                }
                ${score ? `<div class="res-entry-sub"><span>${escapeHtml(score)}</span></div>` : ""}
              </div>
            `;
          }

          const subParts = [institution, location, score]
            .filter(Boolean)
            .map(escapeHtml)
            .join(" • ");

          return `
            <div class="res-entry">
              <div class="res-entry-header">
                <span class="res-entry-title">${escapeHtml(degree || "Degree")}</span>
                ${dateLine ? `<span class="res-entry-date">${dateLine}</span>` : ""}
              </div>
              ${subParts ? `<div class="res-entry-sub">${subParts}</div>` : ""}
            </div>
          `;
        })
        .join("")}
    </section>
  `;
}

function renderSkillsSection(skills, isClassic) {
  const valid = skills.filter((s) => s.category.trim() || s.items.trim());
  if (valid.length === 0) return "";

  if (isClassic) {
    return `
      <section class="res-section">
        <h3 class="res-section-title">Technical Skills</h3>
        <table class="res-skills-table">
          <tbody>
            ${valid
              .map((item) => {
                const cat = item.category.trim();
                const list = item.items.trim();
                return `
                  <tr>
                    <td class="res-skill-label">${escapeHtml(cat)}</td>
                    <td>${escapeHtml(list)}</td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </section>
    `;
  }

  return `
    <section class="res-section">
      <h3 class="res-section-title">Skills</h3>
      <div class="res-skills-list">
        ${valid
          .map((item) => {
            const cat = item.category.trim();
            const list = item.items.trim();
            return `
              <div class="res-skill-row">
                ${cat ? `<strong>${escapeHtml(cat)}:</strong> ` : ""}${escapeHtml(list)}
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderAchievementsSection(achievements, isClassic) {
  const valid = (achievements || []).filter(
    (a) => (a.title || "").trim() || (a.details || "").trim()
  );
  if (valid.length === 0) return "";

  if (isClassic) {
    return `
      <section class="res-section">
        <h3 class="res-section-title">Notable Achievements</h3>
        ${valid
          .map((item) => {
            const title = (item.title || "").trim() || "Achievement";
            const details = (item.details || "").trim();
            return `
              <div class="res-entry">
                <div class="res-entry-header res-achievement-header">
                  <span class="res-entry-title">${escapeHtml(title)}</span>
                  ${details ? `<span class="res-achievement-details">${escapeHtml(details)}</span>` : ""}
                </div>
              </div>
            `;
          })
          .join("")}
      </section>
    `;
  }

  return `
    <section class="res-section">
      <h3 class="res-section-title">Notable Achievements</h3>
      ${valid
        .map((item) => {
          const title = (item.title || "").trim() || "Achievement";
          return `
            <div class="res-entry">
              <div class="res-entry-header">
                <span class="res-entry-title">${escapeHtml(title)}</span>
              </div>
              ${renderBullets(item.details)}
            </div>
          `;
        })
        .join("")}
    </section>
  `;
}

export function renderPreview(state) {
  const sheet = document.getElementById("resume-sheet");
  if (!sheet) return;

  const isClassic = state.meta.template !== "modern";

  // Apply template, font, and accent color custom properties
  sheet.dataset.template = state.meta.template;
  sheet.dataset.font = state.meta.fontFamily || "roboto";
  sheet.style.setProperty("--accent-color", state.meta.accentColor);

  const headerHtml = renderHeader(state.personal, isClassic);
  const summaryHtml = renderSummarySection(state.personal.summary);
  const educationHtml = renderEducationSection(state.education, isClassic);
  const experienceHtml = renderExperienceSection(state.experience);
  const projectsHtml = renderProjectsSection(state.projects, isClassic);
  const skillsHtml = renderSkillsSection(state.skills, isClassic);
  const achievementsHtml = renderAchievementsSection(state.achievements, isClassic);

  if (isClassic) {
    sheet.innerHTML = `
      ${headerHtml}
      ${summaryHtml}
      ${educationHtml}
      ${experienceHtml}
      ${projectsHtml}
      ${skillsHtml}
      ${achievementsHtml}
    `;
  } else {
    sheet.innerHTML = `
      ${headerHtml}
      <div class="res-body-grid">
        <aside class="res-sidebar">
          ${educationHtml}
          ${skillsHtml}
          ${achievementsHtml}
        </aside>
        <div class="res-main">
          ${summaryHtml}
          ${experienceHtml}
          ${projectsHtml}
        </div>
      </div>
    `;
  }
}