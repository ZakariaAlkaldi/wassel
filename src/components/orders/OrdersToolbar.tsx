import type { AmountSortOption, DateSortOption } from "../../types/order";
import { CalendarIcon, SortAmountIcon } from "../ui/icons";
import { SelectField } from "../ui/SelectField";
import { OrdersSearch } from "./OrdersSearch";

const DATE_OPTIONS = [
  { value: "newest", label: "ترتيب بالتاريخ: الأحدث" },
  { value: "oldest", label: "ترتيب بالتاريخ: الأقدم" },
] as const;

const AMOUNT_OPTIONS = [
  { value: "none", label: "ترتيب بالمبلغ: الكل" },
  { value: "highest", label: "ترتيب بالمبلغ: الأعلى" },
  { value: "lowest", label: "ترتيب بالمبلغ: الأقل" },
] as const;

interface OrdersToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  dateSort: DateSortOption;
  onDateSortChange: (value: DateSortOption) => void;
  amountSort: AmountSortOption;
  onAmountSortChange: (value: AmountSortOption) => void;
}

export function OrdersToolbar({
  query,
  onQueryChange,
  dateSort,
  onDateSortChange,
  amountSort,
  onAmountSortChange,
}: OrdersToolbarProps) {
  return (
    <div>
      <div className="hidden rounded-xl border border-line bg-surface p-4 shadow-card md:block">
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-45 flex-1">
            <OrdersSearch value={query} onChange={onQueryChange} />
          </div>
          <SelectField
            id="orders-date-sort"
            ariaLabel="ترتيب الطلبات حسب التاريخ"
            value={dateSort}
            options={DATE_OPTIONS}
            onChange={onDateSortChange}
            className="w-70 xl:w-85"
          />
          <SelectField
            id="orders-amount-sort"
            ariaLabel="ترتيب الطلبات حسب المبلغ"
            value={amountSort}
            options={AMOUNT_OPTIONS}
            onChange={onAmountSortChange}
            className="w-55 xl:w-70"
          />
        </div>
      </div>

      <div className="space-y-3 md:hidden">
        <OrdersSearch value={query} onChange={onQueryChange} />
        <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2">
          <SelectField
            id="orders-date-sort-mobile"
            ariaLabel="ترتيب الطلبات حسب التاريخ"
            value={dateSort}
            options={DATE_OPTIONS}
            onChange={onDateSortChange}
            icon={<CalendarIcon className="size-4" />}
          />
          <SelectField
            id="orders-amount-sort-mobile"
            ariaLabel="ترتيب الطلبات حسب المبلغ"
            value={amountSort}
            options={AMOUNT_OPTIONS}
            onChange={onAmountSortChange}
            icon={<SortAmountIcon className="size-4" />}
          />
        </div>
      </div>
    </div>
  );
}
