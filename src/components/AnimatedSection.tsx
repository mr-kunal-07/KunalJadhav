import type { ReactNode } from "react";

export default function AnimatedSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`section-reveal ${className}`}>{children}</div>;
}
