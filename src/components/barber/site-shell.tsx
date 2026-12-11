import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X, Instagram, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/data/barber-house";

const nav = [{ to: "/", label: "Início" }, { to: "/servicos", label: "Serviços & Valores" }, { to: "/clube", label: "Clube & Vantagens" }] as const;
function Brand() { return <Link to="/" className="flex w-fit flex-col"><span className="font-display text-2xl uppercase">Barber House<span className="text-primary">.</span></span><span className="mt-1 font-mono text-[8px] text-muted-foreground uppercase">Estética masculina · Macapá</span></Link>; }
export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return <div className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"><div className="page-container relative flex h-20 items-center justify-between gap-4"><Brand />
      <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">{nav.map((item) => <Link key={item.to} to={item.to} activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} className="text-xs text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link>)}</nav>
      <div className="flex items-center gap-2"><Button asChild className="h-11 rounded-none px-4 text-xs"><Link to="/agendar">Agendar<ArrowUpRight /></Link></Button><Button size="icon" variant="outline" className="h-11 w-11 rounded-none lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>
      {open && <nav id="mobile-nav" aria-label="Navegação mobile" className="absolute top-full right-0 left-0 border-b border-border bg-card px-5 py-4 lg:hidden">{nav.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="block border-b border-border py-4 text-sm">{item.label}</Link>)}</nav>}
    </div></header>
    <main key={pathname} className="page-reveal">{children}</main>
    <footer className="border-t border-border bg-card"><div className="page-container grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]"><div><Brand /><p className="mt-5 max-w-xs text-xs leading-6 text-muted-foreground">{BUSINESS.address}</p><Button asChild variant="link" className="mt-3 h-auto justify-start px-0 text-xs"><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin />Traçar rota</a></Button></div><div><p className="font-mono text-xs text-primary uppercase">Na sua agenda</p><p className="mt-5 text-sm">Segunda a Sábado</p><p className="mt-2 font-mono text-xl">09h — 20h</p><p className="mt-3 text-xs text-muted-foreground">Domingo · fechado</p></div><div><nav aria-label="Navegação do rodapé" className="flex flex-col gap-4">{nav.map((item) => <Link to={item.to} key={item.to} className="text-xs text-muted-foreground hover:text-primary">{item.label}</Link>)}</nav><Button asChild variant="link" className="mt-4 h-auto px-0 text-xs"><a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram />{BUSINESS.instagram}</a></Button></div></div><div className="page-container flex flex-wrap justify-between gap-4 border-t border-border py-5 font-mono text-[9px] text-muted-foreground uppercase"><span>Barbearia Barber House</span><span>Buritizal · Macapá / AP</span></div></footer>
  </div>;
}
