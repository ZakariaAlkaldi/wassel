import type { Order } from "../../types/order";
import {
  formatAmount,
  formatOrderDateTime,
  formatOrderId,
  getCurrencyLabel,
  isToday,
} from "../../utils/formatters";
import { CalendarIcon, ClockIcon } from "../ui/icons";
import { OrderStatusBadge } from "./OrderStatusBadge";

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const isTodayOrder = isToday(order.created_at);

  return (
    <article className="rounded-xl border border-line bg-surface p-3 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <span
          dir="ltr"
          className="inline-flex items-center rounded-md bg-soft px-2 py-1 text-label-sm font-semibold text-brand tabular-nums"
        >
          {formatOrderId(order.id)}
        </span>
        <OrderStatusBadge status={order.status} label={order.status_ar} />
      </div>

      <h2 className="mt-3 text-headline-md font-semibold tracking-normal text-ink">
        {order.customer}
      </h2>

      <div className="my-3 h-px bg-line" />

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="text-body-sm text-ink-soft whitespace-nowrap">
          المبلغ:{" "}
          <span className="text-body-md font-semibold text-ink tabular-nums">
            {formatAmount(order.total)}
          </span>{" "}
          <span>{getCurrencyLabel(order.currency)}</span>
        </p>
        <p className="flex items-center gap-1.5 text-body-sm text-ink-soft whitespace-nowrap">
          {isTodayOrder ? (
            <ClockIcon className="size-4 shrink-0" />
          ) : (
            <CalendarIcon className="size-4 shrink-0" />
          )}
          <span className="tabular-nums">
            {formatOrderDateTime(order.created_at)}
          </span>
        </p>
      </div>
    </article>
  );
}
