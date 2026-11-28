import type { PaginationResult } from "../types/order";

export const DESKTOP_PAGE_SIZE = 15;
export const MOBILE_PAGE_SIZE = 7;

/**
 * Slices a collection for the requested page and clamps the page into range.
 * The input collection is never mutated.
 */
export function paginate<T>(
  items: T[],
  requestedPage: number,
  pageSize: number,
): PaginationResult<T> {
  const safePageSize = Math.max(1, Math.floor(pageSize));
  const totalPages = Math.max(1, Math.ceil(items.length / safePageSize));
  const page = Math.min(Math.max(1, Math.floor(requestedPage)), totalPages);
  const startIndex = (page - 1) * safePageSize;
  const pageItems = items.slice(startIndex, startIndex + safePageSize);

  return {
    items: pageItems,
    page,
    totalPages,
    rangeStart: items.length === 0 ? 0 : startIndex + 1,
    rangeEnd: items.length === 0 ? 0 : startIndex + pageItems.length,
  };
}
