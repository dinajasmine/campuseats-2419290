// Pure functions for my feature (search menu by name): no React, no Firebase.

// "Nasi Lemak" -> n, na, nas, nasi, l, le, lem, lema, lemak (all lower case)
export function makeKeywords(name) {
  return name
    .toLowerCase()
    .split(/\s+/)
    .flatMap((w) => Array.from({ length: w.length }, (_, i) => w.slice(0, i + 1)))
}

// Keep the items whose name contains the search text, ignoring upper/lower case.
export function searchMenu(items, text) {
  const word = text.trim().toLowerCase()
  if (!word) return items
  return items.filter((item) => item.name.toLowerCase().includes(word))
}