import { InboxIcon } from "./icons";

interface EmptyStateProps {
  hasQuery: boolean;
}

export function EmptyState({ hasQuery }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-soft text-ink-muted">
        <InboxIcon className="size-6" />
      </span>
      <p className="mt-4 text-headline-sm font-semibold text-ink">
        {hasQuery ? "لا توجد طلبات مطابقة" : "لا توجد طلبات لعرضها"}
      </p>
      <p className="mt-1 max-w-sm text-body-sm text-ink-soft">
        {hasQuery
          ? "جرّب البحث باسم زبون آخر أو امسح البحث لعرض جميع الطلبات."
          : "ستظهر الطلبات هنا بمجرد توفرها."}
      </p>
    </div>
  );
}
