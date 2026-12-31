import { z } from "zod";
import { getRequestHeader } from "@tanstack/react-start/server";
import { SALES_PLANS, planTotal, type SalesPlanId } from "./sales";
const primary = "https://www.meucbfpm.sbs";
const allowedOrigins = [primary, "https://meucbfpm.sbs", "https://brain-booster-core.lovable.app"];
export function checkoutOrigin(origin: string) {
  return allowedOrigins.includes(origin) ? origin : primary;
}
export class MercadoError extends Error {
  constructor(public status: number) {
    super(
      "Não foi possível concluir a solicitação ao Mercado Pago. Tente novamente ou fale com o atendimento.",
    );
  }
}
async function mercado(path: string, init: { method?: string; body?: unknown } = {}) {
  const key = process.env["LOVABLE_API_KEY"],
    connection = process.env["MERCADOPAGO_CONNECTION_KEY"];
  if (!key || !connection) throw new Error("O pagamento ainda não está configurado.");
  const response = await fetch(`https://connector-gateway.lovable.dev/mercadopago/${path}`, {
    method: init.method ?? "GET",
    headers: {
      Authorization: `Bearer ${key}`,
      "X-Connection-Api-Key": connection,
      "Content-Type": "application/json",
    },
    ...(init.body ? { body: JSON.stringify(init.body) } : {}),
  });
  if (!response.ok) {
    const body = await response.text();
    console.error(`Mercado Pago [${response.status}]: ${body}`);
    throw new MercadoError(response.status);
  }
  return response.json() as Promise<unknown>;
}
const orderSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  status: z.string(),
  plan: z.string(),
  months: z.number(),
  total_cents: z.number(),
  checkout_url: z.string().nullable(),
  preference_id: z.string().nullable(),
  mp_payment_id: z.string().nullable(),
});
const paymentSchema = z.object({
  id: z.union([z.number(), z.string()]),
  external_reference: z.string().nullable().optional(),
  status: z.string(),
  transaction_amount: z.number(),
  currency_id: z.string(),
  collector_id: z.number(),
  live_mode: z.boolean(),
});
export function validStudyPayment(
  payment: z.infer<typeof paymentSchema>,
  order: { id: string; total_cents: number },
) {
  return (
    payment.live_mode &&
    payment.collector_id === 723825259 &&
    payment.external_reference === order.id &&
    payment.currency_id === "BRL" &&
    Math.round(payment.transaction_amount * 100) === order.total_cents
  );
}
export async function confirmStudyPayment(id: string) {
  if (!/^\d{1,30}$/.test(id)) return;
  let raw: unknown;
  try {
    raw = await mercado(`v1/payments/${id}`);
  } catch (e) {
    if (e instanceof MercadoError && e.status === 404) return;
    throw e;
  }
  const payment = paymentSchema.parse(raw);
  if (
    !payment.external_reference ||
    !z.string().uuid().safeParse(payment.external_reference).success
  )
    return;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("study_orders")
    .select("id,total_cents")
    .eq("id", payment.external_reference)
    .maybeSingle();
  if (error) throw new Error("Não foi possível conferir o pedido.");
  if (!data || !validStudyPayment(payment, data)) return;
  const { error: applyError } = await supabaseAdmin.rpc("apply_study_payment", {
    _order: data.id,
    _payment: String(payment.id),
    _status: payment.status,
    _cents: Math.round(payment.transaction_amount * 100),
    _currency: payment.currency_id,
  });
  if (applyError) throw new Error("Não foi possível atualizar seu acesso.");
}
export async function syncOrders(userId: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: rows, error } = await supabaseAdmin
    .from("study_orders")
    .select("id,status,mp_payment_id")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(12);
  if (error) throw new Error("Não foi possível consultar seus pedidos.");
  for (const row of rows ?? []) {
    if (row.status === "reversed") continue;
    if (row.mp_payment_id) {
      await confirmStudyPayment(row.mp_payment_id);
      continue;
    }
    const result = z
      .object({ results: z.array(z.object({ id: z.union([z.string(), z.number()]) })) })
      .parse(
        await mercado(
          `v1/payments/search?external_reference=${row.id}&sort=date_created&criteria=desc&limit=20`,
        ),
      );
    for (const payment of result.results) await confirmStudyPayment(String(payment.id));
  }
  return { ok: true };
}
export async function beginStudyCheckout(userId: string, planId: SalesPlanId, origin: string) {
  const plan = SALES_PLANS.find((p) => p.id === planId);
  if (!plan) throw new Error("Escolha um plano válido.");
  await syncOrders(userId);
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.rpc("claim_study_checkout", {
    _user: userId,
    _plan: plan.id,
    _months: plan.months,
    _total: planTotal(plan),
  });
  if (error) throw new Error("Não foi possível preparar seu pedido.");
  const { order, claimed } = z.object({ order: orderSchema, claimed: z.boolean() }).parse(data);
  if (order.checkout_url) return { url: order.checkout_url };
  if (!claimed)
    throw new Error(
      "Seu pagamento está sendo preparado ou precisa de conferência. Tente verificar o acesso ou fale com o atendimento.",
    );
  const back = `${checkoutOrigin(origin)}/assinatura?plano=${plan.id}`;
  const host = getRequestHeader("host") ?? "";
  const dev =
    host.includes("localhost") ||
    host.includes("-dev.lovable.app") ||
    host.startsWith("id-preview--");
  const notification = `https://project--de40cdf7-7b30-4ec7-8566-02553ae3cb88${dev ? "-dev" : ""}.lovable.app/api/public/mercadopago-webhook`;
  try {
    const preference = z.object({ id: z.string(), init_point: z.string().url() }).parse(
      await mercado("checkout/preferences", {
        method: "POST",
        body: {
          items: [
            {
              id: plan.id,
              title: `MEUCBFPM — plano ${plan.name} (${plan.months} meses)`,
              quantity: 1,
              unit_price: planTotal(plan) / 100,
              currency_id: "BRL",
            },
          ],
          external_reference: order.id,
          payment_methods: {
            installments: plan.months,
            default_installments: plan.months,
          },
          notification_url: notification,
          back_urls: { success: back, pending: back, failure: back },
          auto_return: "approved",
        },
      }),
    );
    const url = new URL(preference.init_point);
    if (
      url.protocol !== "https:" ||
      !(url.hostname === "mercadopago.com.br" || url.hostname.endsWith(".mercadopago.com.br"))
    )
      throw new Error("O Mercado Pago retornou um endereço inválido.");
    const { error: saveError } = await supabaseAdmin
      .from("study_orders")
      .update({ preference_id: preference.id, checkout_url: preference.init_point })
      .eq("id", order.id)
      .eq("status", "pending");
    if (saveError)
      throw new Error("O pagamento foi preparado, mas precisa de conferência pelo atendimento.");
    return { url: preference.init_point };
  } catch (e) {
    if (e instanceof MercadoError && e.status >= 400 && e.status < 500) {
      const { error: resetError } = await supabaseAdmin
        .from("study_orders")
        .update({ checkout_claimed: false })
        .eq("id", order.id)
        .eq("status", "pending");
      if (resetError) console.error("Não foi possível liberar a tentativa", resetError.code);
    }
    throw e;
  }
}
