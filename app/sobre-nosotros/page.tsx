import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = { title: "Nosotros", description: "TRAKK crea soluciones de IA y automatización para empresas en Colombia." };

const principles = [
  ["Impacto antes que novedad", "No implementamos tecnología por tendencia. Elegimos lo que resuelve un problema real."],
  ["Cerca de la operación", "Entendemos el trabajo desde dentro antes de proponer una solución."],
  ["Claro y medible", "Cada proyecto tiene un objetivo concreto y una forma simple de evaluar su resultado."],
];

export default function SobreNosotrosPage() {
  return <>
    <section className="relative overflow-hidden px-6 pb-24 pt-14 lg:px-8 lg:pb-36 lg:pt-24"><div className="absolute -right-40 top-0 -z-10 size-[34rem] rounded-full bg-accent/10 blur-3xl" /><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Nosotros</p><h1 className="mt-6 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.065em] sm:text-7xl">Hacemos que la inteligencia artificial sea <span className="text-accent">útil.</span></h1><p className="mt-8 max-w-2xl text-lg leading-8 text-white/60">TRAKK nace para acercar la automatización y la IA a las empresas que sostienen la economía real. Sin complejidad innecesaria, sin promesas vacías.</p></div></section>
    <section className="border-y border-white/10 px-6 py-20 lg:px-8 lg:py-28"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Nuestra visión</p><h2 className="mt-5 text-3xl font-medium tracking-[-0.045em] sm:text-5xl">Empresas más ágiles, equipos más enfocados.</h2></div><p className="max-w-xl text-lg leading-8 text-white/60">Creemos que la tecnología debe devolver tiempo y claridad a las personas. Por eso convertimos procesos complejos en sistemas sencillos que permiten a los equipos concentrarse en el trabajo que realmente importa.</p></div></section>
    <section className="px-6 py-24 lg:px-8 lg:py-32"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Cómo pensamos</p><div className="mt-10 grid gap-4 md:grid-cols-3">{principles.map(([title, description], index) => <article key={title} className="rounded-2xl border border-white/10 p-7"><span className="font-mono text-xs text-accent">0{index + 1}</span><h2 className="mt-16 text-2xl font-medium tracking-[-0.04em]">{title}</h2><p className="mt-4 leading-7 text-white/60">{description}</p></article>)}</div></div></section>
    <section className="px-6 pb-24 lg:px-8 lg:pb-32"><div className="mx-auto max-w-7xl rounded-3xl bg-white/[0.04] px-7 py-12 sm:px-12"><h2 className="max-w-3xl text-3xl font-medium tracking-[-0.045em] sm:text-5xl">Una alianza para mover tu empresa hacia adelante.</h2><Button href="/contacto" className="mt-8">Hablemos</Button></div></section>
  </>;
}
