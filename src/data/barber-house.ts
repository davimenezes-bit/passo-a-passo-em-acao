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
