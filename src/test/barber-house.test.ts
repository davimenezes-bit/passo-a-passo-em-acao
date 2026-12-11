import { describe, expect, it } from "vitest";

import { BUSINESS, SERVICES, WHATSAPP_URL, serviceWhatsAppUrl } from "@/data/barber-house";

describe("Barber House business rules", () => {
  it("keeps every published service name and price exact", () => {
    expect(SERVICES.map(({ name, price }) => ({ name, price }))).toEqual([
      { name: "Corte Masculino", price: "R$ 45" },
      { name: "Barba Terapia com Toalha Quente", price: "R$ 40" },
      { name: "Combo Corte + Barba", price: "R$ 75" },
      { name: "Corte Infantil", price: "R$ 40" },
      { name: "Acabamento / Pezinho", price: "R$ 20" },
      { name: "Depilação Nasal ou Orelha", price: "R$ 25" },
    ]);
  });

  it.each(SERVICES)("prefills the exact service name for $name", ({ name }) => {
    const url = new URL(serviceWhatsAppUrl(name));

    expect(url.origin + url.pathname).toBe("https://wa.me/5596981227563");
    expect(url.searchParams.get("text")).toBe(`Olá! Gostaria de agendar: ${name} na Barber House`);
  });

  it("uses the supplied general booking and location details", () => {
    expect(WHATSAPP_URL).toBe(
      "https://wa.me/5596981227563?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20hor%C3%A1rio%20na%20Barber%20House.",
    );
    expect(BUSINESS.address).toBe("R. Hildemar Maia, 2936 - Buritizal, Macapá - AP, 68902-870");
  });
});
