import type { FinancingOption, PhysicalParticipation, StayOption, ToolItem } from "@/domain/community/types";

export const stayOptions: StayOption[] = [
  {
    id: "individual-completa",
    title: "Habitación individual · aportación completa",
    roomType: "private",
    pricePerNightCents: 15000,
    nights: 3,
    totalCents: 45000,
    description: "150 € por noche, 450 € por tres noches.",
  },
  {
    id: "individual-reducida",
    title: "Habitación individual · aportación reducida",
    roomType: "private",
    pricePerNightCents: 11000,
    nights: 3,
    totalCents: 33000,
    description: "110 € por noche, 330 € por tres noches.",
  },
  {
    id: "compartida-completa",
    title: "Habitación compartida · aportación completa",
    roomType: "shared",
    pricePerNightCents: 13500,
    nights: 3,
    totalCents: 40500,
    description: "135 € por noche, 405 € por tres noches.",
  },
  {
    id: "compartida-reducida",
    title: "Habitación compartida · aportación reducida",
    roomType: "shared",
    pricePerNightCents: 9000,
    nights: 3,
    totalCents: 27000,
    description: "90 € por noche, 270 € por tres noches.",
  },
];

export const financingOptions: FinancingOption[] = [
  {
    percent: 70,
    label: "Financiación orientativa del 70 %",
    description: "Para que puedas participar cuando el coste sea una barrera.",
  },
  {
    percent: 50,
    label: "Financiación orientativa del 50 %",
    description: "Una ayuda parcial para repartir el coste de la estancia.",
  },
];

export function physicalParticipation(
  summary: string,
  tools: ToolItem[],
  requiresStay = true,
): PhysicalParticipation {
  return {
    requiresStay,
    summary,
    stayOptions,
    financingOptions,
    ownLaundryOption: true,
    tools,
    materialsNote:
      "El proyecto debe poder realizarse con los recursos que el Mas ya tiene. Si puedes traer material propio, se puede acordar una compensación o ajuste de la estancia con coordinación; no es automático.",
  };
}

export function financedAmount(totalCents: number, percent: 50 | 70) {
  const support = Math.round((totalCents * percent) / 100);
  return { supportCents: support, remainingCents: totalCents - support };
}
