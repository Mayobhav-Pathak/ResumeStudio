export function generateId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `id_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createEmptyState() {
  return {
    meta: {
      template: "classic",
      accentColor: "#1d4ed8",
      fontFamily: "roboto",
    },
    personal: {
      name: "",
      role: "",
      mail: "",
      phno: "",
      location: "",
      portfolio: "",
      github: "",
      linkedin: "",
      summary: "",
    },
    education: [createBlankEntry("education")],
    experience: [createBlankEntry("experience")],
    projects: [createBlankEntry("projects")],
    skills: [createBlankEntry("skills")],
    achievements: [createBlankEntry("achievements")],
  };
}


export function createBlankEntry(section) {
  switch (section) {
    case "education":
      return {
        id: generateId(),
        degree: "",
        institution: "",
        location: "",
        startDate: "",
        endDate: "",
        score: "",
      };
    case "experience":
      return {
        id: generateId(),
        role: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        highlights: "",
      };
    case "projects":
      return {
        id: generateId(),
        name: "",
        techStack: "",
        link: "",
        description: "",
      };
    case "skills":
      return {
        id: generateId(),
        category: "",
        items: "",
      };
    case "achievements":
      return {
        id: generateId(),
        title: "",
        details: "",
      };
    default:
      throw new Error(`Unknown section: ${section}`);
  }
}