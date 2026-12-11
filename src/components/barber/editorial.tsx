import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES, SERVICE_DURATIONS } from "@/data/barber-house";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 flex items-center gap-3 font-mono text-xs text-primary uppercase"><span className="h-px w-8 bg-primary" />{children}</p>;
}
export function ServiceMenu({ preview = false }: { preview?: boolean }) {
  return <div className="border-t border-border">{(preview ? SERVICES.slice(0, 3) : SERVICES).map((service, index) => <article key={service.name} className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border py-7 md:grid-cols-[2rem_1fr_6rem_11rem]">
    <span className="hidden font-mono text-xs text-muted-foreground md:block">0{index + 1}</span>
    <div className="min-w-0"><h3 className="font-display text-xl uppercase transition-colors group-hover:text-primary sm:text-2xl">{service.name}</h3><p className="mt-2 max-w-lg text-xs leading-6 text-muted-foreground sm:text-sm">{service.description}</p><span className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground"><Clock3 className="size-3" />{SERVICE_DURATIONS[index]} min</span></div>
    <p className="font-mono text-base whitespace-nowrap">{service.price}</p>
    <Button variant="outline" asChild className="col-span-2 h-11 rounded-none text-xs md:col-span-1"><Link to="/agendar" search={{ servico: service.name }}>Escolher Horário<ArrowUpRight /></Link></Button>
  </article>)}</div>;
}
