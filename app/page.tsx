import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";

const sectors = ["Industria", "Manufactura", "Logística", "Construcción", "Energía", "Salud"];
const metrics = ["Documentos procesados", "Flujos conectados", "Decisiones aceleradas"];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-24 pt-14 lg:px-8 lg:pb-36 lg:pt-24">
        <div className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(circle_at_75%_20%,rgba(199,255,61,0.16),transparent_26rem)]" />
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/60"><span className="size-2 rounded-full bg-accent" /> IA aplicada a negocios</p>
            <h1 className="max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.065em] text-white sm:text-7xl lg:text-8xl">La operación de tu empresa, <span className="text-accent">en movimiento.</span></h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-white/60 sm:text-xl">Diseñamos e implementamos automatizaciones e inteligencia artificial para que tu equipo deje de perseguir procesos y empiece a impulsar resultados.</p>
            <div className="mt-10 flex flex-wrap gap-3"><Button href="/contacto">Conversemos sobre tu operación</Button><Button href="/servicios" variant="secondary">Explorar soluciones</Button></div>
          </div>

          <div className="relative rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-2xl shadow-black/30 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5 text-xs text-white/50"><span>TRAKK / OPERACIONES</span><span className="text-accent">EN LÍNEA</span></div>
            <div className="grid gap-4 py-7 sm:grid-cols-2"><div className="rounded-xl bg-white/[0.06] p-5"><p className="text-xs text-white/45">Procesos automatizados</p><p className="mt-3 text-4xl tracking-[-0.06em]">24<span className="text-accent">/7</span></p></div><div className="rounded-xl bg-accent p-5 text-ink"><p className="text-xs font-medium opacity-65">Información dispersa</p><p className="mt-3 text-4xl tracking-[-0.06em]">0</p></div></div>
            <div className="space-y-4">{metrics.map((label, index) => <div key={label} className="grid grid-cols-[1fr_auto] items-center gap-4 text-sm"><span className="text-white/65">{label}</span><span className="font-mono text-xs text-accent">0{index + 1}</span><div className="col-span-2 h-px bg-white/10"><div className="h-px bg-accent" style={{ width: `${82 - index * 17}%` }} /></div></div>)}</div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] px-6 py-7 lg:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 text-xs font-medium uppercase tracking-[0.14em] text-white/45">{sectors.map((sector) => <span key={sector}>{sector}</span>)}</div></section>

      <section className="px-6 py-24 lg:px-8 lg:py-32"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Lo que hacemos" title="Tecnología que se adapta a tu empresa." description="Sin plataformas de moda ni proyectos interminables. Identificamos dónde hay fricción y construimos soluciones que generan impacto medible." /><div className="mt-14 grid gap-4 md:grid-cols-3"><ServiceCard number="01" title="Automatización inteligente" description="Conectamos tareas, equipos y sistemas para que el trabajo avance sin cuellos de botella." /><ServiceCard number="02" title="IA para decisiones" description="Convertimos documentos y datos operativos en información clara, útil y accionable." /><ServiceCard number="03" title="Soluciones a medida" description="Diseñamos la herramienta que tu operación necesita, de principio a fin." /></div></div></section>

      <section className="px-6 pb-24 lg:px-8 lg:pb-32"><div className="mx-auto max-w-7xl rounded-3xl bg-accent px-7 py-14 text-ink sm:px-12 lg:flex lg:items-end lg:justify-between lg:gap-12"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-60">El siguiente paso</p><h2 className="mt-5 max-w-2xl text-4xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-6xl">Tu operación ya tiene el potencial. Hagámoslo avanzar.</h2></div><Button href="/contacto" variant="secondary" className="mt-8 shrink-0 border-ink/25 text-ink hover:border-ink/50 hover:bg-ink/5 lg:mt-0">Agenda una conversación</Button></div></section>
    </>
  );
}
