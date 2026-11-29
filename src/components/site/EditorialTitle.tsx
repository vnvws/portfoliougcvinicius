import type { ReactNode } from "react";

export function EditorialTitle({ children, word, className = "" }: { children?: ReactNode; word: string; className?: string }) {
  return <h2 className={`editorial-title ${className}`}>{children}<span className="editorial-highlight editorial-serif">{word}</span></h2>;
}