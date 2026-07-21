import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Automatización e inteligencia artificial a la medida de tu operación.",
};

const services = [
  { number: "01", title: "Automatización de procesos", description: "Eliminamos tareas repetitivas y conectamos los sistemas que hoy obligan a tu equipo a copiar, revisar y perseguir información.", items: ["Flujos operativos", "Integraciones entre sistemas", "Alertas y seguimiento"] },
  { number: "02", title: "IA para documentos y datos", description: "Transformamos archivos, correos y datos dispersos en información estructurada para que las decisiones sucedan con más rapidez.", items: ["Extracción de documentos", "Clasificación inteligente", "Consultas sobre información interna"] },
  { number: "03", title: "Herramientas a medida", description: "Construimos soluciones digitales precisas para los retos que no caben en una plataforma estándar.", items: ["Dashboards operativos", "Portales internos", "Aplicaciones especializadas"] },
];

export default function ServiciosPage() {
  return <>
    <section className="px-6 pb-20 pt-14 lg:px-8 lg:pb-28 lg:pt-24"><div className="mx-auto max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Servicios</p><h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.065em] sm:text-7xl">Soluciones para que el trabajo <span className="text-accent">avance solo.</span></h1><p className="mt-8 max-w-2xl text-lg leading-8 text-white/60">Partimos de la realidad de tu operación: procesos, personas y sistemas existentes. Luego diseñamos la solución que libera más tiempo y crea más control.</p></div></section>
    <section className="border-y border-white/10 bg-white/[0.025] px-6 py-6 lg:px-8"><div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 text-sm text-white/55"><span>Industria</span><span>Manufactura</span><span>Logística</span><span>Construcción</span><span>Energía</span><span>Salud</span></div></section>
    <section className="px-6 py-20 lg:px-8 lg:py-28"><div className="mx-auto max-w-7xl"><div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-3">{services.map((service) => <article key={service.number} className="bg-ink p-7 sm:p-9"><p className="text-xs font-medium tracking-[0.16em] text-accent">{service.number}</p><h2 className="mt-16 text-3xl font-medium tracking-[-0.045em]">{service.title}</h2><p className="mt-5 leading-7 text-white/60">{service.description}</p><ul className="mt-10 space-y-3 border-t border-white/10 pt-6 text-sm text-white/70">{service.items.map((item) => <li key={item} className="flex gap-3"><span className="text-accent">—</span>{item}</li>)}</ul></article>)}</div></div></section>
    <section className="px-6 pb-24 lg:px-8 lg:pb-32"><div className="mx-auto grid max-w-7xl gap-8 border-t border-white/10 pt-12 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Así trabajamos</p><h2 className="mt-5 max-w-3xl text-3xl font-medium tracking-[-0.045em] sm:text-5xl">Diagnóstico claro. Implementación concreta. Impacto visible.</h2></div><Button href="/contacto">Cuéntanos tu reto</Button></div></section>
  </>;
}
