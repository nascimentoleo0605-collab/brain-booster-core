export const SALES_PLANS = [
  { id: "mensal", name: "Mensal", months: 1, monthlyCents: 3490 },
  { id: "trimestral", name: "Trimestral", months: 3, monthlyCents: 2990 },
  { id: "semestral", name: "Semestral", months: 6, monthlyCents: 2490 },
  { id: "anual", name: "Anual", months: 12, monthlyCents: 2190 },
] as const;
export type SalesPlanId = (typeof SALES_PLANS)[number]["id"];
export const money = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
export const planTotal = (plan: (typeof SALES_PLANS)[number]) => plan.months * plan.monthlyCents;
export const WHATSAPP = "https://wa.me/55984679565";
export const whatsappMessage = (message: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(message)}`;

export const planDiscount = (plan: (typeof SALES_PLANS)[number]) =>
  Math.round((1 - plan.monthlyCents / SALES_PLANS[0].monthlyCents) * 100);
export const dailyCents = (plan: (typeof SALES_PLANS)[number]) =>
  Math.round(plan.monthlyCents / 30);
