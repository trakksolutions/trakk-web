import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contacto", description: "Conversemos sobre cómo la IA y la automatización pueden impulsar tu empresa." };

export default function ContactoPage() {
  return <section className="px-6 pb-24 pt-14 lg:px-8 lg:pb-32 lg:pt-24"><div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Contacto</p><h1 className="mt-6 text-5xl font-medium leading-[0.98] tracking-[-0.065em] sm:text-7xl">Hablemos de lo que sigue.</h1><p className="mt-8 max-w-md text-lg leading-8 text-white/60">Cuéntanos qué proceso está frenando a tu equipo. Encontraremos el punto de partida con más potencial.</p><div className="mt-14 border-t border-white/10 pt-6"><p className="text-sm text-white/45">Trabajamos con empresas de Colombia en industria, manufactura, logística, construcción, energía y salud.</p></div></div><ContactForm /></div></section>;
}
