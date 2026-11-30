import { projectsData } from "./projectsData.js?v=p7";
import { createProjectCard } from "./projectCard.js?v=p5";
import { renderMoreProjects } from "./moreProjects.js?v=p5";

// Featured projects -> large cards in the sideways track (#projectsContainer).
// The rest -> the "More projects" index (list + preview, moreProjects.js).
const container = document.getElementById("projectsContainer");

const featured = projectsData.filter(p => p.featured);
const more = projectsData.filter(p => !p.featured);

featured.forEach((project, index) => {
  container.appendChild(createProjectCard(project, index + 1));
});

renderMoreProjects(
  document.getElementById("moreProjectsList"),
  document.getElementById("moreProjectsPreview"),
  more,
  featured.length + 1
);

// Position dots for the mobile swipe row (hidden on desktop via CSS).
// Indicator only: the active dot is the card closest to the row's center.
const dots = document.createElement("div");
dots.className = "projects-dots";
dots.setAttribute("aria-hidden", "true");
const cards = Array.from(container.children);
cards.forEach(() => dots.appendChild(document.createElement("span")));
container.after(dots);

let dotsFrame = 0;
function updateDots() {
  dotsFrame = 0;
  const box = container.getBoundingClientRect();
  const center = box.left + box.width / 2;
  let active = 0;
  let best = Infinity;
  cards.forEach((card, i) => {
    const r = card.getBoundingClientRect();
    const d = Math.abs(r.left + r.width / 2 - center);
    if (d < best) { best = d; active = i; }
  });
  Array.from(dots.children).forEach((dot, i) => dot.classList.toggle("active", i === active));
}
container.addEventListener("scroll", () => {
  if (!dotsFrame) dotsFrame = requestAnimationFrame(updateDots);
}, { passive: true });
document.addEventListener("langchange", updateDots);
updateDots();

// Back/next arrows for mouse users on the swipe row (narrow windows). They use
// the AI Hub arrow style (.hub-arrow, shown by CSS only with a fine pointer)
// and appear only while the row is a real scroller with more to scroll in
// that direction; on wide screens (scroll-driven track) they stay hidden.
// scrollLeft is negative in RTL, so positions are measured with Math.abs.
const ARROW_LABELS = {
  en: { prev: "Previous projects", next: "Next projects" },
  he: { prev: "הפרויקטים הקודמים", next: "הפרויקטים הבאים" }
};
const chevron = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrows = [-1, 1].map((dir) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "hub-arrow projects-arrow " + (dir < 0 ? "hub-arrow-prev" : "hub-arrow-next");
  b.dataset.dir = String(dir);
  b.hidden = true;
  b.innerHTML = chevron;
  b.addEventListener("click", () => {
    const rtl = document.documentElement.getAttribute("dir") === "rtl";
    const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
    const step = (cards[0] ? cards[0].offsetWidth : container.clientWidth) + gap;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollBy({ left: dir * (rtl ? -1 : 1) * step, behavior: reduce ? "auto" : "smooth" });
  });
  return b;
});
container.before(arrows[0]);
container.after(arrows[1]);

function updateArrows() {
  const scrolls = /auto|scroll/.test(getComputedStyle(container).overflowX);
  const max = scrolls ? container.scrollWidth - container.clientWidth : 0;
  const pos = Math.abs(container.scrollLeft);
  arrows[0].hidden = pos <= 2;
  arrows[1].hidden = pos >= max - 2;
}
function labelArrows() {
  const l = ARROW_LABELS[document.documentElement.getAttribute("lang") === "he" ? "he" : "en"];
  arrows[0].setAttribute("aria-label", l.prev);
  arrows[1].setAttribute("aria-label", l.next);
}
container.addEventListener("scroll", updateArrows, { passive: true });
window.addEventListener("resize", updateArrows);
document.addEventListener("langchange", () => { labelArrows(); updateArrows(); });
labelArrows();
updateArrows();

// Cards render after the zoom transitions were measured; re-measure.
if (window.ZoomTransition) window.ZoomTransition.refresh();
