export const BUSINESS = {
  name: "Barbearia Barber House",
  shortName: "Barber House",
  address: "R. Hildemar Maia, 2936 - Buritizal, Macapá - AP, 68902-870",
  phoneDisplay: "(96) 98122-7563",
  instagram: "@barberhousemacapa",
  instagramUrl: "https://www.instagram.com/barberhousemacapa/",
  mapsUrl:
    "https://maps.google.com/?q=Barbearia+Barber+House+R.+Hildemar+Maia,+2936+-+Buritizal,+Macap%C3%A1+-+AP",
} as const;

export const WHATSAPP_URL =
  "https://wa.me/5596981227563?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20Barber%20House.";

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1600&q=80";

export const GALLERY_IMAGES = {
  haircut:
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
  beard:
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80",
  tools:
    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80",
} as const;

export const SERVICES = [
  {
    name: "Corte Masculino",
    description: "Corte personalizado, finalização e orientação para o seu estilo.",
    price: "R$ 45",
  },
  {
    name: "Barba Terapia com Toalha Quente",
    description: "Toalha quente, navalha e cuidado completo para alinhar a barba.",
    price: "R$ 40",
  },
  {
    name: "Combo Corte + Barba",
    description: "A experiência completa para sair com corte e barba em dia.",
    price: "R$ 75",
  },
  {
    name: "Corte Infantil",
    description: "Atendimento paciente e um corte confortável para os pequenos.",
    price: "R$ 40",
  },
  {
    name: "Acabamento / Pezinho",
    description: "Contornos precisos para manter o corte alinhado entre visitas.",
    price: "R$ 20",
  },
  {
    name: "Depilação Nasal ou Orelha",
    description: "Remoção segura dos pelos com praticidade e acabamento limpo.",
    price: "R$ 25",
  },
] as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/5596981227563?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsAppUrl(serviceName: string) {
  return whatsappUrl(`Olá! Gostaria de agendar: ${serviceName} na Barber House`);
}

export const SERVICE_DURATIONS = [30, 30, 45, 30, 15, 15] as const;
export const TIME_SLOTS = ["09:30", "11:00", "14:30", "16:00", "18:30"] as const;
export const BOOKING_STORAGE_KEY = "barber-house-reservations-v1";
export type BookingDay = { iso: string; day: number; weekday: string; month: string };
export type LocalReservation = { date: string; time: string; service: string };

export function upcomingBookingDays(now: Date, count = 7): BookingDay[] {
  const local = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Belem", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = (type: string) => local.find((item) => item.type === type)?.value ?? "01";
  const date = new Date(`${part("year")}-${part("month")}-${part("day")}T12:00:00Z`);
  const days: BookingDay[] = [];
  while (days.length < count) {
    if (date.getUTCDay() !== 0) {
      days.push({ iso: date.toISOString().slice(0, 10), day: date.getUTCDate(), weekday: new Intl.DateTimeFormat("pt-BR", { weekday: "short", timeZone: "UTC" }).format(date), month: new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "UTC" }).format(date) });
    }
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return days;
}

export function slotStatus(dayIndex: number, date: string, time: string, reservations: LocalReservation[]) {
  if (reservations.some((item) => item.date === date && item.time === time)) return "reserved";
  if (dayIndex === 0 || (dayIndex % 2 === 1 ? time === "11:00" : time === "16:00")) return "occupied";
  return "available";
}

export function parseReservations(raw: string | null): LocalReservation[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is LocalReservation => typeof item === "object" && item !== null && typeof item.date === "string" && typeof item.time === "string" && typeof item.service === "string");
  } catch { return []; }
}

export function bookingMessage(day: number, time: string, service: string) {
  return `Olá! Vim pelo site da Barber House. Gostaria de confirmar meu agendamento para o *Dia ${day}* às *${time}* — Serviço: *${service}*.`;
}

export function pageHead(title: string, description: string, image?: string) {
  return { meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
  ] };
}
