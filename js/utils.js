// Small helpers shared by the other scripts
const $ = (id) => document.getElementById(id);

// True when the visitor asked for less motion
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// Marks button number n in a group as selected
const press = (box, n) => [...box.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
