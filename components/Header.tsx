import Link from "next/link";
import Button from "./Button";

const navigation = [{ href: "/servicios", label: "Servicios" }, { href: "/sobre-nosotros", label: "Nosotros" }, { href: "/contacto", label: "Contacto" }];

export default function Header() {
  return <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8"><Link href="/" className="flex items-center gap-2" aria-label="TRAKK, inicio"><span className="grid size-7 place-items-center rounded-md bg-accent text-sm font-black text-ink">T</span><span className="text-sm font-semibold tracking-[0.2em] text-white">TRAKK</span></Link><nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">{navigation.map((item) => <Link key={item.href} href={item.href} className="text-sm text-white/65 transition hover:text-white">{item.label}</Link>)}</nav><Button href="/contacto" className="px-4 py-2.5 text-xs">Hablemos</Button></header>;
}
