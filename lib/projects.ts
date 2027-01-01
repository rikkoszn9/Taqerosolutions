/**
 * Your real projects. The "Projects" part of the site stays hidden until
 * there is at least one entry here.
 *
 * Only describe work you actually did, get the client's permission before
 * naming them, and use "Concept" for work nobody commissioned.
 *
 * Put screenshots in public/projects (about 1600 × 1000 pixels) and refer to
 * them as "/projects/file-name.jpg".
 */
export type Project = {
  title: string;
  kind: "Client project" | "Own product" | "Concept";
  /** The client or type of business, for example "Dental clinic, Zurich". */
  client: string;
  /** What was slow or difficult before. */
  problem: string;
  /** What you built. */
  solution: string;
  /** Tools it uses or connects to. */
  tools: string[];
  image?: { src: string; alt: string };
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  // Copy this block for each project and remove the slashes:
  // {
  //   title: "",
  //   kind: "Client project",
  //   client: "",
  //   problem: "",
  //   solution: "",
  //   tools: [],
  //   image: { src: "/projects/example.jpg", alt: "" },
  //   link: { href: "https://", label: "Visit the website" },
  // },
];
