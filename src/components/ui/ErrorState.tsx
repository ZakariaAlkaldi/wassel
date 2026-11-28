import { AlertCircleIcon, RefreshIcon } from "./icons";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-md border border-danger-border bg-danger-bg px-6 py-8 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-surface/70 text-danger-text">
          <AlertCircleIcon className="size-6" />
        </span>
        <div>
          <p className="text-headline-sm font-semibold text-danger-text">
            تعذّر تحميل الطلبات
          </p>
          <p className="mt-1 text-body-sm text-danger-text/90">{message}</p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-brand px-4 text-label-md text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <RefreshIcon className="size-4" />
          إعادة المحاولة
        </button>
      </div>
    </div>
  );
}
