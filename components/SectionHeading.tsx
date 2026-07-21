import type { ReactNode } from "react";
type SectionHeadingProps = { eyebrow: string; title: ReactNode; description?: string };
export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) { return <div className="max-w-3xl"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p><h2 className="text-3xl font-medium tracking-[-0.045em] text-white sm:text-5xl">{title}</h2>{description && <p className="mt-5 max-w-2xl text-base leading-7 text-white/60 sm:text-lg">{description}</p>}</div>; }
