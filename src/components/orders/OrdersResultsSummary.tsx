interface OrdersResultsSummaryProps {
  total: number;
  rangeStart: number;
  rangeEnd: number;
  variant: "desktop" | "mobile";
}

export function OrdersResultsSummary({
  total,
  rangeStart,
  rangeEnd,
  variant,
}: OrdersResultsSummaryProps) {
  if (variant === "desktop") {
    return (
      <p className="text-body-sm text-ink-soft">
        عرض <span className="font-semibold text-ink tabular-nums">{rangeStart}</span>{" "}
        إلى{" "}
        <span className="font-semibold text-ink tabular-nums">{rangeEnd}</span> من
        أصل <span className="font-semibold text-ink tabular-nums">{total}</span>{" "}
        طلب
      </p>
    );
  }

  return (
    <div className="flex items-start justify-between gap-3 text-body-sm text-ink-soft">
      <p>
        إجمالي الطلبات:{" "}
        <span className="font-semibold text-ink tabular-nums">{total}</span> طلب
      </p>
      <p>
        عرض النتائج:{" "}
        <span className="font-semibold text-ink tabular-nums">
          {rangeStart} - {rangeEnd}
        </span>
      </p>
    </div>
  );
}
