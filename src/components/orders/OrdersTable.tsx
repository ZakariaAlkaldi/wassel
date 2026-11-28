import type { Order } from "../../types/order";
import { OrderTableRow } from "./OrderTableRow";

interface OrdersTableProps {
  orders: Order[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-190 border-collapse">
        <thead>
          <tr className="h-11 border-b border-line bg-canvas">
            <th
              scope="col"
              className="w-[14%] px-6 text-start text-label-sm font-medium text-ink-soft"
            >
              رقم الطلب
            </th>
            <th
              scope="col"
              className="px-6 text-start text-label-sm font-medium text-ink-soft"
            >
              اسم الزبون
            </th>
            <th
              scope="col"
              className="w-[17%] px-6 text-start text-label-sm font-medium text-ink-soft"
            >
              المبلغ
            </th>
            <th
              scope="col"
              className="w-[16%] px-6 text-center text-label-sm font-medium text-ink-soft"
            >
              الحالة
            </th>
            <th
              scope="col"
              className="w-[18%] px-6 text-center text-label-sm font-medium text-ink-soft"
            >
              التاريخ
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <OrderTableRow key={order.id} order={order} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
