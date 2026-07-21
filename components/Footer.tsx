import Link from "next/link";

export default function Footer() {
  return <footer className="border-t border-white/10 bg-ink px-6 py-8 lg:px-8"><div className="mx-auto flex w-full max-w-7xl flex-col gap-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between"><Link href="/" className="font-semibold tracking-[0.2em] text-white">TRAKK</Link><p>IA y automatización para empresas que quieren avanzar.</p><p>© {new Date().getFullYear()} TRAKK</p></div></footer>;
}
