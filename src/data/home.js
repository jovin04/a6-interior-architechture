// Home page content. Later the admin panel will supply this.
export const slides = [
  { image: "/images/hero-1.jpg", title: "Spaces designed around the way you live" },
  { image: "/images/hero-2.jpg", title: "Workplaces that earn their square feet" },
];
export const categories = [
  { name: "Commercial", href: "/projects/commercial", image: "/images/commercial.jpg" },
  { name: "Residential", href: "/projects/residential", image: "/images/residential.jpg" },
];
export const services = [
  ["Architecture", "Building design from first sketch to approval drawings."],
  ["Interior design", "Layouts, materials, lighting and furniture as one scheme."],
  ["Turnkey execution", "One team manages vendors, site work and handover."],
  ["Renovation", "Existing homes and offices reworked with care."],
];
export const projects = [1, 2, 3, 4].map((n) => ({
  name: `Project ${n}`,
  type: n % 2 ? "Residential" : "Commercial",
  image: `/images/project-${n}.jpg`,
}));
// Replace with real figures
export const stats = [["00", "Years of experience"], ["00", "Projects completed"], ["00", "Happy clients"], ["00", "Cities served"]];
export const steps = ["Consult", "Concept", "Design", "Execute", "Hand over"];
// Replace with real client feedback
export const testimonials = [
  { quote: "Client feedback will appear here.", name: "Client name, project" },
  { quote: "A second review will appear here.", name: "Client name, project" },
];
