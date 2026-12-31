export const SALES_PLANS = [
  { id: "mensal", name: "Mensal", months: 1, monthlyCents: 2990 },
  { id: "trimestral", name: "Trimestral", months: 3, monthlyCents: 2490 },
  { id: "semestral", name: "Semestral", months: 6, monthlyCents: 1990 },
  { id: "anual", name: "Anual", months: 12, monthlyCents: 1590 },
] as const;
export type SalesPlanId = typeof SALES_PLANS[number]["id"];
export const money = (cents: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
export const planTotal = (plan: typeof SALES_PLANS[number]) => plan.months * plan.monthlyCents;
export const WHATSAPP = "https://wa.me/55984679565";
export const whatsappMessage = (message: string) => `${WHATSAPP}?text=${encodeURIComponent(message)}`;
