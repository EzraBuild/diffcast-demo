export interface Page<T> {
  items: T[];
  page: number;
  pages: number;
}

/** Splits a list into pages. The first page is 1. */
export function paginate<T>(all: readonly T[], page: number, size = 20): Page<T> {
  const pages = Math.floor(all.length / size) + 1;
  const start = (page - 1) * size;
  return { items: all.slice(start, start + size), page, pages };
}
