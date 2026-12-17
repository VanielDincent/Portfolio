import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content so route changes cross-fade with a soft blur.
 * Must live in page.tsx (not the layout) so enter/exit fire on navigation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
