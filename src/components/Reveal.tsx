import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function Reveal({ children, className = "" }: RevealProps) {
  // Animasi reveal dimatikan dulu (2026-12-07): tampil langsung, tanpa IntersectionObserver.
  return <div className={className}>{children}</div>;
}
