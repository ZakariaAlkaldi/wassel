export type OrderStatus = "new" | "on_the_way" | "delivered";

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface OrderTimeline {
  step: string;
  at: string;
}

export interface Order {
  id: string;
  customer: string;
  phone: string;
  total: number;
  currency: string;
  delivery_fee: number;
  created_at: string;
  status: OrderStatus;
  status_ar: string;
  address: string;
  items: OrderItem[];
  timeline: OrderTimeline[];
}

export type DateSortOption = "newest" | "oldest";

export type AmountSortOption = "none" | "highest" | "lowest";

export interface PaginationResult<T> {
  items: T[];
  page: number;
  totalPages: number;
  rangeStart: number;
  rangeEnd: number;
}
