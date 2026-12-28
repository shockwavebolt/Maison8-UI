import type { ReactNode } from "react";

type PageContainerProps = {
  as?: "main" | "section" | "header" | "div";
  children: ReactNode;
  className?: string;
};

export function PageContainer({
  as: Tag = "main",
  children,
  className = "",
}: PageContainerProps) {
  return (
    <Tag
      className={`mx-auto w-full max-w-page px-4 sm:px-6  lg:px-12 xl:px-16 ${className}`}
    >
      {children}
    </Tag>
  );
}
