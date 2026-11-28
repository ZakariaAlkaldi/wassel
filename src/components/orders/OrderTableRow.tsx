import type { Order } from "../../types/order";
import {
  formatAmount,
  formatOrderDate,
  formatOrderId,
  getCurrencyLabel,
} from "../../utils/formatters";
import { OrderStatusBadge } from "./OrderStatusBadge";

interface OrderTableRowProps {
  order: Order;
}

export function OrderTableRow({ order }: OrderTableRowProps) {
  return (
    <tr className="h-13 border-b border-line transition-colors last:border-b-0 hover:bg-soft">
      <td className="px-6 align-middle text-start text-body-md font-medium text-ink-soft tabular-nums">
        <span dir="ltr">{formatOrderId(order.id)}</span>
      </td>
      <td className="px-6 align-middle text-start text-body-md font-medium text-ink">
        {order.customer}
      </td>
      <td className="px-6 align-middle text-start whitespace-nowrap">
        <span className="inline-flex items-baseline gap-1.5">
          <span className="text-body-md font-semibold text-ink tabular-nums">
            {formatAmount(order.total)}
          </span>
          <span className="text-body-sm text-ink-soft">
            {getCurrencyLabel(order.currency)}
          </span>
        </span>
      </td>
      <td className="px-6 text-center align-middle">
        <OrderStatusBadge status={order.status} label={order.status_ar} />
      </td>
      <td className="px-6 align-middle text-center text-body-md text-ink-soft whitespace-nowrap tabular-nums">
        {formatOrderDate(order.created_at)}
      </td>
    </tr>
  );
}
