import cloud from "@/assets/trinity-cloud.webp.asset.json";
import portrait from "@/assets/oppenheimer-portrait.jpeg.asset.json";
import chrome from "@/assets/chrome-study.webp.asset.json";
import film from "@/assets/silent-frame.webp.asset.json";
import director from "@/assets/team-director.webp.asset.json";
import designer from "@/assets/team-designer.webp.asset.json";

// Replace the bracketed values below when your studio details are ready.
export const content = {
  studio: "HEIMER STUDIOH",
  wordmark: "HEIMER",
  titleLines: ["HEIMER", "STUDIOH"],
  tagline: "Animation. Editing. Design.",
  description: "An independent studio of animators, editors and designers. Animation, film editing and design by HEIMER STUDIOH.",
  navigation: [
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Work", id: "work" },
    { label: "Team", id: "team" },
    { label: "Contact", id: "contact" },
  ],
  localTime: "LOCAL TIME",
  scroll: "Scroll",
  hero: { image: cloud.url, alt: "The Trinity mushroom cloud rising into a black sky" },
  marquee: "ANIMATION • VIDEO EDITING • DESIGN • MOTION GRAPHICS • 3D / VFX •",
  about: {
    statement: "An independent studio of animators, editors and designers.",
    paragraph: "We turn ideas into images that stay. From the first sketch to the final frame.",
  },
  servicesTitle: "OUR DISCIPLINES",
  services: [
    { name: "Animation", description: "Stories brought to life, frame by frame." },
    { name: "Video Editing", description: "Every cut has a purpose." },
    { name: "Graphic / Brand Design", description: "Identities with a point of view." },
    { name: "Motion Graphics", description: "Ideas in motion." },
    { name: "3D / VFX", description: "Beyond the ordinary frame." },
  ],
  workTitle: "SELECTED WORK",
  view: "VIEW",
  closeProject: "Close project",
  projects: [
    { title: "The Shape of Silence", category: "MOTION DESIGN / 3D", image: chrome.url, alt: "Sculptural chrome ring hovering above black water" },
    { title: "Between the Frames", category: "FILM / ART DIRECTION", image: film.url, alt: "A solitary figure in a monumental concrete tunnel" },
  ],
  teamTitle: "THE COLLECTIVE",
  portfolioLabel: "PORTFOLIO",
  team: [
    { name: "[NAME]", role: "[ROLE]", bio: "Finds the story beneath the surface.", portfolioUrl: "[PORTFOLIO URL]", image: director.url, alt: "Black and white studio portrait, first team member" },
    { name: "[NAME]", role: "[ROLE]", bio: "Makes the abstract feel real.", portfolioUrl: "[PORTFOLIO URL]", image: designer.url, alt: "Black and white studio portrait, second team member" },
  ],
  contactTitle: "LET’S BUILD SOMETHING.",
  contact: { email: "[EMAIL]", phone: "[PHONE]", instagram: "[INSTAGRAM URL]" },
  contactLabels: { email: "Email", phone: "Phone", instagram: "Instagram" },
  form: {
    name: "Name", email: "Email", message: "Message", send: "SEND",
    pending: "Your message has not been sent. The studio contact channel is not connected yet; your details remain here.",
  },
  final: {
    image: portrait.url,
    alt: "J. Robert Oppenheimer wearing his porkpie hat",
    quote: "“Now I am become Death, the destroyer of worlds.”",
    credit: "J. ROBERT OPPENHEIMER",
    copyright: "HEIMER STUDIOH © 2026",
  },
  openNavigation: "Open navigation",
  closeNavigation: "Close navigation",
  navigationLabel: "Main navigation",
  backToTop: "Back to top",
};

export function externalWebsite(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}