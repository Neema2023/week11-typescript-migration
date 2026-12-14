import type { ReactNode } from "react";

export type StatusMessageProps = { children: ReactNode };

export function StatusMessage({ children }: StatusMessageProps) {
  return <h2>{children}</h2>;
}
