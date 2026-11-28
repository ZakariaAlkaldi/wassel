import ordersFile from "../data/orders.json";
import type { Order, OrderStatus } from "../types/order";

const DATA_ERROR_MESSAGE = "تعذّر قراءة بيانات الطلبات.";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOrderStatus(value: string): value is OrderStatus {
  return value === "new" || value === "on_the_way" || value === "delivered";
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    typeof value.customer === "string" &&
    typeof value.phone === "string" &&
    typeof value.total === "number" &&
    typeof value.currency === "string" &&
    typeof value.delivery_fee === "number" &&
    typeof value.created_at === "string" &&
    typeof value.status === "string" &&
    isOrderStatus(value.status) &&
    typeof value.status_ar === "string" &&
    typeof value.address === "string" &&
    Array.isArray(value.items) &&
    Array.isArray(value.timeline)
  );
}

function parseOrders(value: unknown): Order[] {
  if (!isRecord(value) || !Array.isArray(value.orders)) {
    throw new Error(DATA_ERROR_MESSAGE);
  }

  const orders = value.orders.filter(isOrder);

  if (orders.length !== value.orders.length) {
    throw new Error(DATA_ERROR_MESSAGE);
  }

  return orders;
}

/**
 * Returns the complete order collection from the bundled JSON source.
 * The returned array is a copy so callers can never mutate the source data.
 */
export async function getOrders(): Promise<Order[]> {
  return parseOrders(ordersFile).slice();
}
