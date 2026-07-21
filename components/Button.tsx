import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = { href: string; children: ReactNode; variant?: "primary" | "secondary"; className?: string };

export default function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const styles = variant === "primary" ? "bg-accent text-ink hover:bg-accent-soft" : "border border-white/15 text-white hover:border-white/35 hover:bg-white/5";
  return <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition duration-200 ${styles} ${className}`}>{children}{variant === "primary" && <span aria-hidden="true">→</span>}</Link>;
}
