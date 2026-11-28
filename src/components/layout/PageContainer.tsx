import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({
  children,
  className = "",
}: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1600px] px-4 md:px-6 xl:px-10 ${className}`}
    >
      {children}
    </div>
  );
}
