// All project content lives here for now. Later the admin panel will supply it.
// To add a project: copy one make(...) line, change the details, and use a new unique slug.
// Arguments: slug, name, category (commercial or residential), type, location, date, image number, extra details

const sample = {
  area: "2,400 sq ft",
  client: "Sample client",
  scope: "Design and execution",
  status: "Completed",
  overview: "Short summary of the project.",
  brief: "Describe what the client asked for.",
  challenge: "Describe the main difficulty, such as space, budget or timeline.",
  solution: "Describe how the design solved it.",
  highlights: ["Italian marble flooring", "Warm layered lighting", "Custom teak joinery", "Smart home controls"],
  testimonial_quote: "",
  testimonial_name: "",
};

const make = (slug, name, category, type, location, date, n, extra = {}) => ({
  slug, name, category, type, location, date,
  image: `/images/project-${((n - 1) % 4) + 1}.jpg`,
  gallery: [1, 2, 3, 4].map((i) => `/images/project-${i}.jpg`),
  ...sample,
  ...extra,
});

export const projects = [
  make("project-one", "Project One", "residential", "Villa", "City One", "2026-08-10", 1),
  make("project-two", "Project Two", "commercial", "Office", "City One", "2026-09-05", 2, {
    testimonial_quote: "Client feedback will appear here.",
    testimonial_name: "Client name, role",
  }),
  make("project-three", "Project Three", "residential", "Apartment", "City Two", "2026-10-20", 3),
  make("project-four", "Project Four", "commercial", "Retail", "City Two", "2026-11-15", 4),
  make("project-five", "Project Five", "commercial", "Hospitality", "City One", "2026-07-02", 5),
  make("project-six", "Project Six", "commercial", "Healthcare", "City Three", "2026-06-18", 6),
  make("project-seven", "Project Seven", "commercial", "Office", "City Three", "2026-05-09", 7),
  make("project-eight", "Project Eight", "residential", "Independent house", "City One", "2026-04-21", 8),
];

export const latestProjects = [...projects]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 4);

// Text and filters for each listing page
export const categoryInfo = {
  commercial: {
    title: "Commercial projects",
    intro: "Offices, retail spaces, hospitality and healthcare interiors designed for how businesses work.",
    banner: "/images/commercial-banner.jpg",
    types: ["Office", "Retail", "Hospitality", "Healthcare"],
  },
  residential: {
    title: "Residential projects",
    intro: "Villas, apartments and independent houses designed around the people who live in them.",
    banner: "/images/residential-banner.jpg",
    types: ["Villa", "Apartment", "Independent house"],
  },
};
