import type { AmountSortOption, DateSortOption, Order } from "../types/order";

function compareByDate(a: Order, b: Order): number {
  return Date.parse(a.created_at) - Date.parse(b.created_at);
}

/**
 * Returns a new, sorted array. The input collection is never mutated.
 * When an amount sort is active it becomes the primary order, with the newest
 * creation date used as the tiebreaker.
 */
export function sortOrders(
  orders: Order[],
  dateSort: DateSortOption,
  amountSort: AmountSortOption,
): Order[] {
  const sorted = orders.slice();

  if (amountSort === "none") {
    sorted.sort((a, b) =>
      dateSort === "newest" ? compareByDate(b, a) : compareByDate(a, b),
    );
    return sorted;
  }

  sorted.sort((a, b) => {
    const amountDifference = a.total - b.total;

    if (amountDifference !== 0) {
      return amountSort === "highest" ? -amountDifference : amountDifference;
    }

    return compareByDate(b, a);
  });

  return sorted;
}
