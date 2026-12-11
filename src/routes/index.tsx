import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Star,
  X,
} from "lucide-react";

import {
  BUSINESS,
  GALLERY_IMAGES,
  HERO_IMAGE,
  SERVICES,
  WHATSAPP_URL,
  serviceWhatsAppUrl,
  whatsappUrl,
} from "@/data/barber-house";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Barber House | Barbearia no Buritizal, Macapá" },
      {
        name: "description",
        content:
          "Corte masculino, barba com toalha quente e Clube Barber House no Buritizal. Agende pelo WhatsApp. Segunda a sábado, das 09h às 20h.",
      },
      { property: "og:title", content: "Barber House | Precisão no corte" },
      {
        property: "og:description",
        content:
          "Barbearia e estética masculina no Buritizal, Macapá. Ambiente climatizado, atendimento pontual e agendamento pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

const NAV_ITEMS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Clube & Vantagens", href: "#clube" },
  { label: "Unidade", href: "#unidade" },
] as const;

const REVIEWS = [
  {
    quote:
      "Horário marcado e atendimento na hora. O degradê ficou alinhado, sem pressa e com atenção aos detalhes.",
    name: "Marcos A.",
  },
  {
    quote:
      "Ambiente climatizado, bebida gelada e atendimento respeitoso. Dá para chegar e realmente relaxar.",
    name: "Rafael S.",
  },
  {
    quote: "Levei meu filho e a experiência foi ótima. Paciência no corte e acabamento impecável.",
    name: "Diego M.",
  },
] as const;

const AMENITIES = [
  "Climatizado",
  "Bebidas geladas",
  "Pix / NFC / Cartões",
  "Estacionamento fácil",
  "Corte infantil",
] as const;

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.2em] text-primary uppercase">
      <span>{number}</span>
      <span className="h-px w-8 bg-primary" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="relative mx-auto grid h-[76px] w-full max-w-[1440px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12">
          <a
            href="#inicio"
            className="group inline-flex w-fit flex-col"
            aria-label="Barber House — início"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-display text-xl font-bold tracking-[-0.02em] text-foreground uppercase sm:text-2xl">
              Barber House
            </span>
            <span className="font-mono text-[8px] tracking-[0.28em] text-muted-foreground uppercase transition-colors group-hover:text-primary sm:text-[9px]">
              Estética masculina
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-2 bg-primary px-4 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover sm:px-5"
            >
              <span className="sm:hidden">Agendar</span>
              <span className="hidden sm:inline">Agendar agora</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center border border-input text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

          {menuOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Navegação mobile"
              className="absolute top-full right-0 left-0 border-b border-border bg-card px-5 py-3 shadow-editorial lg:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between border-b border-border py-4 text-sm font-medium text-foreground last:border-b-0"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                  <ArrowRight className="size-4 text-primary" aria-hidden="true" />
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main>
        <section id="inicio" className="scroll-mt-20 overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12 lg:py-20">
            <div className="motion-safe:animate-editorial-in">
              <div className="mb-7 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase sm:text-xs">
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                Buritizal <span className="text-primary">•</span> Macapá - AP
              </div>

              <h1 className="display-tight max-w-[720px] text-[clamp(3.35rem,6.2vw,6.6rem)] text-foreground">
                Precisão no corte. Respeito ao <span className="text-primary">seu tempo.</span>
              </h1>

              <p className="mt-7 max-w-[530px] text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Cuidado masculino personalizado em um lounge climatizado. Corte, barba e atendimento
                no horário — sem complicação.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-3 bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  Agendar pelo WhatsApp
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#servicos"
                  className="inline-flex min-h-13 items-center justify-center gap-3 border border-input px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Ver serviços e preços
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 flex w-fit items-center gap-3 border-l-2 border-primary pl-4">
                <Star className="size-4 fill-current text-primary" aria-hidden="true" />
                <p className="text-xs text-muted-foreground sm:text-sm">
                  <strong className="font-semibold text-foreground">5.0 no Google</strong>{" "}
                  <span aria-hidden="true">·</span> +150 avaliações reais
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 border-t border-border pt-6">
                <div className="border-r border-border pr-4">
                  <p className="font-mono text-[9px] tracking-[0.16em] text-muted-foreground uppercase">
                    Segunda — Sábado
                  </p>
                  <p className="mt-2 font-mono text-sm text-foreground">09h — 20h</p>
                </div>
                <div className="pl-5">
                  <p className="font-mono text-[9px] tracking-[0.16em] text-muted-foreground uppercase">
                    Seu atendimento
                  </p>
                  <p className="mt-2 font-mono text-xs text-foreground sm:text-sm">
                    Agendado ou por ordem
                  </p>
                </div>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-[680px] motion-safe:animate-editorial-in-late lg:ml-auto">
              <div className="mb-3 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-muted-foreground uppercase">
                <span>Barber House / 001</span>
                <span className="hidden sm:inline">Craft & care</span>
              </div>
              <div className="border border-border bg-card p-2 shadow-editorial sm:p-3">
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5]">
                  <img
                    src={HERO_IMAGE}
                    alt="Barbeiro trabalhando com precisão em uma barbearia de ambiente sofisticado"
                    className="image-moody size-full object-cover"
                    fetchPriority="high"
                  />
                  <div
                    className="image-shade pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  />
                  <p className="absolute right-5 bottom-5 left-5 font-mono text-[9px] tracking-[0.2em] text-foreground uppercase">
                    Tradição no ofício. Precisão no resultado.
                  </p>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <section id="servicos" className="scroll-mt-20 border-y border-border bg-card">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <div>
                <SectionLabel number="01">Menu de serviços</SectionLabel>
                <h2 className="display-tight mt-5 text-5xl sm:text-6xl lg:text-7xl">
                  Escolha seu <span className="text-primary">ritual.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-muted-foreground lg:ml-auto">
                Sem pacotes complicados. Escolha o cuidado que você precisa e agende direto com a
                nossa equipe.
              </p>
            </div>

            <div className="mt-12 border-t border-border sm:mt-16">
              {SERVICES.map((service, index) => (
                <article
                  key={service.name}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-5 border-b border-border py-6 md:grid-cols-[minmax(0,1fr)_8rem_7rem] md:items-center md:py-7"
                >
                  <div className="flex gap-4 sm:gap-6">
                    <span className="mt-1 hidden font-mono text-[10px] text-muted-foreground sm:inline">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-foreground uppercase transition-colors group-hover:text-primary sm:text-2xl">
                        {service.name}
                      </h3>
                      <p className="mt-2 max-w-xl text-xs leading-6 text-muted-foreground sm:text-sm">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <p className="pt-1 font-mono text-sm font-medium whitespace-nowrap text-foreground md:pt-0 md:text-right">
                    {service.price}
                  </p>
                  <a
                    href={serviceWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Agendar ${service.name}`}
                    className="col-span-2 inline-flex min-h-10 items-center justify-center gap-2 border border-input px-4 text-xs font-semibold text-foreground transition-colors group-hover:border-primary/60 hover:bg-primary hover:text-primary-foreground md:col-span-1"
                  >
                    Agendar
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <SectionLabel number="02">Feito nos detalhes</SectionLabel>
              <h2 className="display-tight mt-5 text-5xl sm:text-6xl lg:text-7xl">
                Ofício que se <span className="text-primary">reconhece.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground lg:ml-auto">
              Técnica, ferramenta certa e atenção ao que faz o seu estilo ser só seu.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-12 md:grid-rows-2 sm:mt-16">
            <figure className="group md:col-span-7 md:row-span-2">
              <div className="relative aspect-[4/5] overflow-hidden border border-border md:aspect-auto md:h-full md:min-h-[620px]">
                <img
                  src={GALLERY_IMAGES.haircut}
                  alt="Corte masculino com degradê de precisão"
                  loading="lazy"
                  decoding="async"
                  className="image-moody size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <div
                  className="image-shade pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <figcaption className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <span className="font-display text-2xl font-bold text-foreground uppercase">
                    Corte & precisão
                  </span>
                  <span className="font-mono text-[10px] text-primary">/ 01</span>
                </figcaption>
              </div>
            </figure>

            <figure className="group md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-border md:aspect-auto md:h-full md:min-h-[298px]">
                <img
                  src={GALLERY_IMAGES.beard}
                  alt="Barba alinhada com navalha e toalha quente"
                  loading="lazy"
                  decoding="async"
                  className="image-moody size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <div
                  className="image-shade pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <figcaption className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <span className="font-display text-xl font-bold text-foreground uppercase">
                    Barba & ritual
                  </span>
                  <span className="font-mono text-[10px] text-primary">/ 02</span>
                </figcaption>
              </div>
            </figure>

            <figure className="group md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-border md:aspect-auto md:h-full md:min-h-[298px]">
                <img
                  src={GALLERY_IMAGES.tools}
                  alt="Ferramentas profissionais de barbearia"
                  loading="lazy"
                  decoding="async"
                  className="image-moody size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <div
                  className="image-shade pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <figcaption className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <span className="font-display text-xl font-bold text-foreground uppercase">
                    Técnica & cuidado
                  </span>
                  <span className="font-mono text-[10px] text-primary">/ 03</span>
                </figcaption>
              </div>
            </figure>
          </div>

          <div id="clube" className="mt-20 grid scroll-mt-24 border border-border md:grid-cols-2">
            <article className="bg-primary p-7 text-primary-foreground sm:p-10 lg:p-12">
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase">
                Assinatura mensal
              </p>
              <h3 className="display-tight mt-6 text-4xl sm:text-5xl">Clube Barber House</h3>
              <p className="mt-5 max-w-md text-sm leading-7 text-primary-foreground/80">
                Quatro visitas por mês para manter o corte sempre alinhado, sem deixar o cuidado
                para depois.
              </p>
              <p className="mt-8 font-mono text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
                4 VISITAS / MÊS
              </p>
              <a
                href={whatsappUrl("Olá! Quero saber mais sobre o Clube Barber House.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-12 items-center gap-3 bg-primary-foreground px-5 text-xs font-bold text-primary transition-opacity hover:opacity-85"
              >
                Quero conhecer o clube
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>

            <article className="bg-card p-7 sm:p-10 lg:p-12">
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                Toda terça-feira
              </p>
              <h3 className="display-tight mt-6 text-4xl sm:text-5xl">Terça do amigo</h3>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                Traga um amigo na terça-feira e ganhe desconto no seu corte. Bom corte fica ainda
                melhor quando é compartilhado.
              </p>
              <p className="mt-8 font-mono text-2xl font-medium tracking-[-0.04em] text-primary sm:text-3xl">
                20% OFF NO CORTE
              </p>
              <a
                href={whatsappUrl(
                  "Olá! Quero aproveitar a Terça do Amigo e agendar meu corte na Barber House.",
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-12 items-center gap-3 border border-input px-5 text-xs font-bold text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                Agendar para terça
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel number="03">Quem senta na cadeira</SectionLabel>
                <h2 className="display-tight mt-5 text-5xl sm:text-6xl lg:text-7xl">
                  Recomendado por <span className="text-primary">quem vive.</span>
                </h2>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <Star className="size-4 fill-current text-primary" aria-hidden="true" />
                5.0 / +150 avaliações
              </div>
            </div>

            <div className="mt-12 grid gap-px border border-border bg-border lg:grid-cols-2 sm:mt-16">
              {REVIEWS.map((review, index) => (
                <article
                  key={review.name}
                  className={`flex flex-col justify-between bg-card p-7 sm:p-9 ${
                    index === 0 ? "lg:row-span-2 lg:min-h-[420px]" : ""
                  }`}
                >
                  <div>
                    <div className="flex gap-1 text-primary" aria-label="5 de 5 estrelas">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="size-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote
                      className={`mt-7 leading-relaxed text-foreground ${
                        index === 0
                          ? "font-display text-2xl font-semibold uppercase sm:text-3xl"
                          : "text-sm leading-7 sm:text-base"
                      }`}
                    >
                      “{review.quote}”
                    </blockquote>
                  </div>
                  <footer className="mt-8 flex items-center justify-between border-t border-border pt-5">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{review.name}</p>
                      <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-muted-foreground uppercase">
                        Avaliação no Google
                      </p>
                    </div>
                    <Check className="size-4 text-primary" aria-hidden="true" />
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="unidade"
          className="mx-auto w-full max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <SectionLabel number="04">Onde nos encontrar</SectionLabel>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <h2 className="display-tight max-w-2xl text-5xl sm:text-6xl lg:text-7xl">
                Sua cadeira está no <span className="text-primary">Buritizal.</span>
              </h2>
              <div className="mt-9 flex items-start gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                    Endereço completo
                  </p>
                  <address className="mt-3 max-w-md text-base leading-7 text-foreground not-italic sm:text-lg">
                    {BUSINESS.address}
                  </address>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 bg-primary px-5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <Navigation className="size-4" aria-hidden="true" />
                  Traçar rota no Maps
                </a>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 border border-input px-5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Instagram className="size-4" aria-hidden="true" />
                  {BUSINESS.instagram}
                </a>
              </div>

              <ul className="mt-10 flex flex-wrap gap-2" aria-label="Comodidades">
                {AMENITIES.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full border border-input px-3 py-2 font-mono text-[9px] tracking-[0.06em] text-muted-foreground uppercase"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden border border-border bg-card">
              <div className="blueprint-grid absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="relative m-5 bg-card/95 p-6 sm:m-8 sm:p-8">
                <div className="flex items-center gap-3">
                  <Clock3 className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold uppercase">Horários</h3>
                </div>
                <div className="mt-8 border-t border-border">
                  <div className="flex items-center justify-between gap-4 border-b border-border py-5">
                    <span className="text-sm text-muted-foreground">Segunda — Sábado</span>
                    <span className="font-mono text-sm text-foreground">09h — 20h</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-border py-5">
                    <span className="text-sm text-muted-foreground">Domingo</span>
                    <span className="font-mono text-sm text-primary">Fechado</span>
                  </div>
                </div>
                <p className="mt-7 text-xs leading-6 text-muted-foreground">
                  Atendimento com hora marcada ou por ordem de chegada. Para reservar seu horário,
                  chame no WhatsApp.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold text-primary transition-opacity hover:opacity-75"
                >
                  {BUSINESS.phoneDisplay}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <a href="#inicio" className="w-fit" aria-label="Voltar ao início">
            <span className="font-display text-2xl font-bold uppercase">Barber House</span>
            <span className="block font-mono text-[8px] tracking-[0.28em] text-muted-foreground uppercase">
              Estética masculina
            </span>
          </a>
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Navegação do rodapé">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <p className="font-mono text-[9px] tracking-[0.12em] text-muted-foreground uppercase">
            Buritizal · Macapá / AP
          </p>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar horário pelo WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex min-h-13 items-center gap-3 bg-primary px-4 text-xs font-bold text-primary-foreground shadow-editorial transition-colors hover:bg-primary-hover sm:right-6 sm:bottom-6 sm:px-5"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        <span className="hidden sm:inline">Agendar horário</span>
      </a>
    </div>
  );
}
