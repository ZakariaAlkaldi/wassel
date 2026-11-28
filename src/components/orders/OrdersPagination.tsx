import { ChevronLeftIcon, ChevronRightIcon } from "../ui/icons";

interface OrdersPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant: "desktop" | "mobile";
}

const BASE_BUTTON =
  "inline-flex items-center justify-center rounded-md border text-label-md tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const ENABLED_BUTTON =
  "border-line bg-surface text-ink hover:border-line-strong hover:bg-soft";

const DISABLED_BUTTON =
  "cursor-not-allowed border-line bg-canvas text-ink-muted";

export function OrdersPagination({
  page,
  totalPages,
  onPageChange,
  variant,
}: OrdersPaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const isDesktop = variant === "desktop";
  const sizeClass = isDesktop ? "h-9" : "size-10";
  const isPreviousDisabled = page <= 1;
  const isNextDisabled = page >= totalPages;

  return (
    <nav
      aria-label="التنقل بين صفحات الطلبات"
      className={`flex flex-wrap items-center gap-1.5 ${
        isDesktop ? "" : "justify-center"
      }`}
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={isPreviousDisabled}
        aria-label="الصفحة السابقة"
        className={`${BASE_BUTTON} ${sizeClass} ${
          isDesktop ? "gap-1.5 px-3" : ""
        } ${isPreviousDisabled ? DISABLED_BUTTON : ENABLED_BUTTON}`}
      >
        <ChevronRightIcon className="size-4" />
        {isDesktop ? <span>السابق</span> : null}
      </button>

      {pages.map((pageNumber) => {
        const isCurrent = pageNumber === page;

        return (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            aria-label={`الصفحة ${pageNumber}`}
            aria-current={isCurrent ? "page" : undefined}
            className={`${BASE_BUTTON} ${sizeClass} min-w-9 px-2 ${
              isCurrent
                ? "border-brand bg-brand text-white"
                : ENABLED_BUTTON
            }`}
          >
            {pageNumber}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={isNextDisabled}
        aria-label="الصفحة التالية"
        className={`${BASE_BUTTON} ${sizeClass} ${
          isDesktop ? "gap-1.5 px-3" : ""
        } ${isNextDisabled ? DISABLED_BUTTON : ENABLED_BUTTON}`}
      >
        {isDesktop ? <span>التالي</span> : null}
        <ChevronLeftIcon className="size-4" />
      </button>
    </nav>
  );
}
