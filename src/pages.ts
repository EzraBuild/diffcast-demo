export interface Page<T> {
  items: T[];
  page: number;
  pages: number;
}

/** Splits a list into pages. The first page is 1. */
export function paginate<T>(all: T[], page: number, size = 20): Page<T> {
  const pages = Math.max(1, Math.ceil(all.length / size));
  const current = Math.min(Math.max(1, Math.trunc(page) || 1), pages);
  const start = (current - 1) * size;
  return { items: all.slice(start, start + size), page: current, pages };
}
