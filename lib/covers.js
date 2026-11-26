// Books without a photo get a cover drawn in CSS. The colour and layout
// come from the book's slug, so each book always looks the same and the
// spine on the home page shelf matches its cover.

const BINDINGS = [
  { bg: "#1F3A68", fg: "#F3EEDF" }, // oxford blue
  { bg: "#1E5B4F", fg: "#F1EBD6" }, // bottle green
  { bg: "#7A2631", fg: "#F6E9D8" }, // oxblood
  { bg: "#D9A93A", fg: "#2A2113" }, // mustard
  { bg: "#1F6F78", fg: "#EEF3EE" }, // teal
  { bg: "#4E3B6B", fg: "#F0E9F5" }, // plum
  { bg: "#33405A", fg: "#E9ECF2" }, // slate
  { bg: "#B4532F", fg: "#FBEDE2" }, // brick
  { bg: "#5F6B2E", fg: "#F2F0DC" }, // olive
  { bg: "#C44569", fg: "#FFF1F4" }, // rickshaw pink
  { bg: "#E6DCC6", fg: "#2B2A33" }, // linen
];

const LAYOUTS = ["frame", "band", "stripe"];

function hash(text) {
  let h = 2166136261;
  for (const char of text) {
    h ^= char.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function coverDesign(book) {
  const h = hash(book.slug);
  const binding = BINDINGS[h % BINDINGS.length];
  return {
    layout: LAYOUTS[(h >>> 7) % LAYOUTS.length],
    bg: book.coverColor || binding.bg,
    fg: binding.fg,
  };
}

export function spineDesign(book) {
  const h = hash(book.slug);
  const { bg, fg } = coverDesign(book);
  return {
    bg,
    fg,
    width: 34 + ((h >>> 3) % 6) * 4, // 34 to 54 px
    height: 158 + ((h >>> 11) % 7) * 8, // 158 to 206 px
  };
}
