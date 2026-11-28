import { PageContainer } from "./PageContainer";

export function Header() {
  return (
    <header className="border-b border-line bg-surface">
      <PageContainer className="flex min-h-22 items-center gap-4 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-card">
            <span
              aria-hidden="true"
              className="font-display text-2xl font-bold leading-none"
            >
              و
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-display-lg-mobile font-bold leading-tight tracking-normal text-ink">
              وصّل
            </span>
            <span className="text-body-sm text-ink-soft md:hidden">
              إدارة ومتابعة طلبات التوصيل.
            </span>
          </div>
        </div>

        <span className="hidden h-10 w-px bg-line md:block" aria-hidden="true" />

        <div className="hidden flex-col md:flex">
          <p className="font-display text-headline-lg font-semibold tracking-normal text-ink">
            متابعة الطلبات
          </p>
          <p className="text-body-md text-ink-soft">
            إدارة ومتابعة طلبات التوصيل.
          </p>
        </div>
      </PageContainer>
    </header>
  );
}
