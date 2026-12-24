export function generateId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `id_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createEmptyState() {
  return {
    meta: {
      template: "classic",
      accentColor: "#000000",
      fontFamily: "roboto",
    },
    personal: {
      name: "John Doe",
      role: "Quant Trader",
      mail: "example@gmail.com",
      phno: "+91 XXXXX XXXXX",
      location: "New Delhi, India",
      portfolio: "",
      github: "https://github.com/",
      linkedin: "https://linkedin.com/in/",
      summary: "2-3 concise sentences highlighting your core strengths, experience, and goals.",
    },
    education: [
      {
        id: generateId(),
        degree: "B.Tech in CSE",
        institution: "ABC University",
        location: "India",
        startDate: "2024",
        endDate: "2028",
        score: "CGPA - 8.5/10",
      },
    ],
    experience: [
      {
        id: generateId(),
        role: "Quant Trader",
        company: "XYZ Company",
        location: "New York",
        startDate: "May 2026",
        endDate: "July 2026",
        highlights: "Built X using Y\nImproved this by X%",
      },
    ],
    projects: [
      {
        id: generateId(),
        name: "Resume Studio",
        techStack: "HTML,CSS,JavaScript",
        link: "https://github.com/Mayobhav-Pathak/ResumeStudio",
        description:
          "Engineered a zero-dependency resume builder featuring live split-screen preview, switchable layouts, dynamic theme customization, and A4 print stylesheet export.",
      },
    ],
    skills: [
      {
        id: generateId(),
        category: "Languages",
        items: "Python, HTML, CSS, JavaScript",
      },
    ],
    achievements: [
      {
        id: generateId(),
        title: "Hackathon Winner",
        details: "Secured 1st prize out of 400 teams",
      },
    ],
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