import { PageContainer } from "./PageContainer";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <PageContainer className="py-5">
        <p className="text-center text-body-sm text-ink-soft">
          منظومة وصّل لخدمات التوصيل الذكية © 2026. جميع الحقوق محفوظة.
        </p>
      </PageContainer>
    </footer>
  );
}
