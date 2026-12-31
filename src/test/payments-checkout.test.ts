import { afterEach, describe, expect, it, vi } from "vitest";
import { SALES_PLANS, planTotal } from "../lib/sales";

vi.mock("@tanstack/react-start/server", () => ({
  getRequestHeader: () => "localhost:8080",
}));

const { rpc, update, orders } = vi.hoisted(() => {
  const update = vi.fn();
  const rpc = vi.fn();
  const orders = vi.fn();
  return { rpc, update, orders };
});

vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { rpc, from: orders },
}));

import { beginStudyCheckout } from "../lib/payments.server";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("Preferências de parcelamento", () => {
  it.each([
    { plan: SALES_PLANS[0], installments: 1 },
    { plan: SALES_PLANS[1], installments: 3 },
    { plan: SALES_PLANS[2], installments: 6 },
    { plan: SALES_PLANS[3], installments: 12 },
  ])("sugere e limita a $installments parcelas sem mudar o total", async ({ plan, installments }) => {
    const orderId = "00000000-0000-4000-8000-000000000001";
    const userId = "00000000-0000-4000-8000-000000000002";
    const checkoutUrl = "https://www.mercadopago.com.br/checkout/test";
    vi.stubEnv("LOVABLE_API_KEY", "local-test-only");
    vi.stubEnv("MERCADOPAGO_CONNECTION_KEY", "local-test-only");
    rpc.mockResolvedValue({
      data: {
        claimed: true,
        order: {
          id: orderId, user_id: userId, status: "pending", plan: plan.id,
          months: plan.months, total_cents: planTotal(plan),
          checkout_url: null, preference_id: null, mp_payment_id: null,
        },
      },
      error: null,
    });
    update.mockReturnValue({ eq: () => ({ eq: async () => ({ error: null }) }) });
    orders.mockReturnValue({
      select: () => ({ eq: () => ({ order: () => ({ limit: async () => ({ data: [], error: null }) }) }) }),
      update,
    });
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({
      id: "test-preference", init_point: checkoutUrl,
    }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(beginStudyCheckout(userId, plan.id, "https://www.meucbfpm.sbs"))
      .resolves.toEqual({ url: checkoutUrl });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const request = fetchMock.mock.calls[0]?.[1] as RequestInit;
    const body = JSON.parse(String(request.body));
    expect(body.payment_methods).toEqual({ installments, default_installments: installments });
    expect(body.items).toEqual([{
      id: plan.id, title: `MEUCBFPM — plano ${plan.name} (${plan.months} meses)`,
      quantity: 1, unit_price: planTotal(plan) / 100, currency_id: "BRL",
    }]);
    expect(body.external_reference).toBe(orderId);
    expect(body.auto_return).toBe("approved");
    expect(body.back_urls).toEqual({
      success: `https://www.meucbfpm.sbs/assinatura?plano=${plan.id}`,
      pending: `https://www.meucbfpm.sbs/assinatura?plano=${plan.id}`,
      failure: `https://www.meucbfpm.sbs/assinatura?plano=${plan.id}`,
    });
    expect(body.notification_url).toContain("-dev.lovable.app/api/public/mercadopago-webhook");
  });
});