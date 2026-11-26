// The four condition grades, from best to most worn.
// Every book in data/books.js uses one of these ids.
export const conditions = [
  {
    id: "like-new",
    label: "Like new",
    summary: "Looks unread",
    description: "No marks or writing, a tight binding and a clean cover. Hard to tell from new.",
  },
  {
    id: "very-good",
    label: "Very good",
    summary: "Lightly read",
    description: "Minor wear on the cover or edges. No writing or highlighting inside.",
  },
  {
    id: "good",
    label: "Good",
    summary: "Read and handled",
    description: "Visible wear. May have a name inside, light pencil marks or some highlighting.",
  },
  {
    id: "acceptable",
    label: "Acceptable",
    summary: "Well used",
    description: "Notes, highlighting or a worn cover, but every page is there and readable.",
  },
];
