import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, ServiceMenu } from "@/components/barber/editorial";
import { BUSINESS, GALLERY_IMAGES, HERO_IMAGE, pageHead } from "@/data/barber-house";

export const Route = createFileRoute("/")({
  head: () => pageHead("Barber House | Precisão no corte, Macapá", "Barbearia Barber House no Buritizal. Corte masculino, barba e cuidado no seu horário. Conheça os serviços e escolha seu atendimento.", HERO_IMAGE),
  component: Home,
});
function Home() {
  return <>
    <section className="home-cover relative flex min-h-[650px] items-end overflow-hidden border-b border-border">
      <img src={HERO_IMAGE} alt="Ofício e cuidado em uma barbearia" className="absolute inset-0 size-full object-cover" fetchPriority="high" />
      <div className="cover-shade absolute inset-0" />
      <div className="page-container relative w-full py-12 sm:py-16"><div className="max-w-3xl"><Eyebrow>Buritizal · Macapá — AP</Eyebrow><p className="mb-5 font-display text-xl uppercase text-foreground">Barbearia Barber House</p>
        <h1 className="display-tight text-5xl sm:text-7xl lg:text-8xl">Precisão no corte.<br />Respeito ao <span className="text-primary">seu tempo.</span></h1>
        <p className="mt-6 max-w-md text-sm leading-7 text-foreground/80">Seu estilo, nosso ofício. Corte e barba com atenção a cada detalhe, em um lounge feito para você desacelerar.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild className="h-13 rounded-none px-6"><Link to="/agendar">Escolher meu horário<ArrowUpRight /></Link></Button><Button asChild variant="outline" className="h-13 rounded-none border-foreground/30 bg-background/40 px-6"><Link to="/servicos">Serviços & valores<ArrowRight /></Link></Button></div>
        <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex flex-wrap items-center gap-3 text-xs"><Star className="size-4 fill-current text-primary" /><strong>5.0 ★ no Google</strong><span className="text-foreground/80">(+150 avaliações)</span><ArrowUpRight className="size-3" /></a>
      </div><div className="mt-10 flex justify-between gap-5 border-t border-foreground/20 pt-5 font-mono text-[10px] text-foreground/80"><span>SEG — SÁB / 09H — 20H</span><span className="hidden sm:block">ESTÉTICA MASCULINA / 01</span></div></div>
    </section>
    <section className="page-container py-16 sm:py-24"><div className="mb-10 flex flex-wrap items-end justify-between gap-6"><div><Eyebrow>01 / O essencial</Eyebrow><h2 className="display-tight text-4xl sm:text-5xl">Seu próximo <span className="text-primary">ritual.</span></h2></div><Button asChild variant="link" className="px-0"><Link to="/servicos">Todos os serviços<ArrowRight /></Link></Button></div><ServiceMenu preview /></section>
    <section className="border-y border-border bg-card"><div className="page-container grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.3fr_0.7fr]"><figure className="group relative overflow-hidden"><img src={GALLERY_IMAGES.haircut} alt="Barbeiro finalizando um corte masculino" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></figure><div className="flex flex-col justify-center"><Eyebrow>02 / Feito nos detalhes</Eyebrow><h2 className="display-tight text-4xl sm:text-5xl">Não é só corte.<br /><span className="text-primary">É cuidado.</span></h2><p className="mt-6 text-sm leading-7 text-muted-foreground">Técnica, conversa boa e acabamento preciso. Um espaço climatizado, bebida gelada e tempo dedicado ao que faz seu estilo ser só seu.</p><Button asChild variant="outline" className="mt-8 h-12 w-fit rounded-none"><Link to="/clube">Conhecer o clube<ArrowUpRight /></Link></Button></div></div></section>
    <section className="page-container grid gap-10 py-16 sm:py-24 md:grid-cols-[1fr_1fr]"><div><Eyebrow>03 / Reputação</Eyebrow><h2 className="display-tight text-4xl sm:text-5xl">Quem senta na cadeira<br /><span className="text-primary">tem a palavra.</span></h2></div><div className="border-l-2 border-primary pl-6"><p className="font-display text-6xl">5.0<span className="ml-3 text-3xl text-primary">★</span></p><p className="mt-4 text-sm text-muted-foreground">Mais de 150 avaliações no Google.</p><Button asChild variant="link" className="mt-5 px-0"><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">Consultar avaliações no Google Maps<ArrowUpRight /></a></Button></div></section>
    <section className="border-t border-border"><div className="page-container flex flex-col justify-between gap-8 py-12 md:flex-row md:items-center"><div><Eyebrow>Nos encontramos no Buritizal</Eyebrow><p className="max-w-lg text-sm leading-7 text-muted-foreground">{BUSINESS.address}</p></div><Button asChild variant="outline" className="h-12 w-fit rounded-none"><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin />Traçar rota</a></Button></div></section>
  </>;
}
