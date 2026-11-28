import type { Order } from "../types/order";

/**
 * Filters orders by customer name only.
 * Arabic text is supported, surrounding whitespace is ignored, and the original
 * collection is never mutated.
 */
export function filterOrdersByCustomer(orders: Order[], query: string): Order[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("ar");

  if (!normalizedQuery) {
    return orders.slice();
  }

  return orders.filter((order) =>
    order.customer.toLocaleLowerCase("ar").includes(normalizedQuery),
  );
}
