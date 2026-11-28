import { CloseIcon, SearchIcon } from "../ui/icons";

interface OrdersSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function OrdersSearch({ value, onChange }: OrdersSearchProps) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute inset-y-0 inset-s-3 flex items-center text-ink-muted">
        <SearchIcon className="size-5" />
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="ابحث باسم الزبون..."
        aria-label="البحث باسم الزبون"
        className="h-10 w-full rounded-md border border-line bg-surface ps-11 pe-10 text-body-md text-ink placeholder:text-ink-muted transition-colors hover:border-line-strong focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/12"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="مسح البحث"
          className="absolute inset-e-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand"
        >
          <CloseIcon className="size-4" />
        </button>
      ) : null}
    </div>
  );
}
