import type { ReactNode } from "react";

/** 1200px max width, 40px side padding (20px below 640px). */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto box-border w-full max-w-site px-gutter max-mobile:px-gutter-mobile ${className}`}>
      {children}
    </div>
  );
}
