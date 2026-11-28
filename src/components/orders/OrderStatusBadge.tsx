import type { OrderStatus } from "../../types/order";

const STATUS_STYLES: Record<OrderStatus, string> = {
  new: "border-status-new-border bg-status-new-bg text-status-new-text",
  on_the_way:
    "border-status-transit-border bg-status-transit-bg text-status-transit-text",
  delivered:
    "border-status-delivered-border bg-status-delivered-bg text-status-delivered-text",
};

interface OrderStatusBadgeProps {
  status: OrderStatus;
  label: string;
}

export function OrderStatusBadge({ status, label }: OrderStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1 text-label-xs tracking-normal ${STATUS_STYLES[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}
