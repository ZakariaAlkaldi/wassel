interface LoadingStateProps {
  variant: "desktop" | "mobile";
}

const DESKTOP_COLUMNS = ["w-16", "flex-1", "w-20", "w-24", "w-28"];

export function LoadingState({ variant }: LoadingStateProps) {
  if (variant === "desktop") {
    return (
      <div aria-busy="true" aria-live="polite">
        <span className="sr-only">جارٍ تحميل الطلبات…</span>
        <div className="flex h-11 items-center gap-6 border-b border-line bg-canvas px-6">
          {DESKTOP_COLUMNS.map((width, index) => (
            <div
              key={index}
              className={`h-3 animate-pulse rounded-sm bg-skeleton ${width}`}
            />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex h-13 items-center gap-6 border-b border-line px-6 last:border-b-0"
          >
            {DESKTOP_COLUMNS.map((width, index) => (
              <div
                key={index}
                className={`h-3 animate-pulse rounded-sm bg-skeleton ${width}`}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      <span className="sr-only">جارٍ تحميل الطلبات…</span>
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="rounded-xl border border-line bg-surface p-3 shadow-card"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="h-5 w-16 animate-pulse rounded-sm bg-skeleton" />
            <div className="h-5 w-20 animate-pulse rounded-sm bg-skeleton" />
          </div>
          <div className="mt-4 h-4 w-40 animate-pulse rounded-sm bg-skeleton" />
          <div className="my-3 h-px bg-line" />
          <div className="flex items-center justify-between gap-3">
            <div className="h-3 w-28 animate-pulse rounded-sm bg-skeleton" />
            <div className="h-3 w-24 animate-pulse rounded-sm bg-skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}
