import { describe, expect, it } from "vitest";
import { SALES_PLANS, planTotal, planDiscount, dailyCents } from "../lib/sales";
import { accessState, type AccessRow } from "../lib/access";
import { checkoutOrigin, validStudyPayment } from "../lib/payments.server";
const now = Date.parse("2026-12-31T19:00:00Z");
const trial: AccessRow = { legacy: false, trial_until: "2027-01-01T19:00:00Z", paid_until: null, trial_answers: 0, assistant_used: 0, summary_used: 0 };
describe("Oferta definida por Leonardo", () => {
  it.each([["mensal", 3490], ["trimestral", 8970], ["semestral", 14940], ["anual", 26280]])("calcula o período %s sem confundir parcela com total", (id, total) => { expect(planTotal(SALES_PLANS.find((p) => p.id === id)!)).toBe(total); });
  it("compara descontos e custo diário com a âncora mensal", () => { expect(SALES_PLANS.map(planDiscount)).toEqual([0, 14, 29, 37]); expect(SALES_PLANS.map(dailyCents)).toEqual([116, 100, 83, 73]); });
  it("encerra o teste exatamente após 24 horas", () => { expect(accessState(trial, false, now)).toBe("trial"); expect(accessState(trial, false, now + 24 * 60 * 60 * 1000)).toBe("expired"); });
  it("preserva contas atuais e do administrador", () => { expect(accessState({ ...trial, legacy: true }, false, now + 48 * 60 * 60 * 1000)).toBe("full"); expect(accessState(null, true, now)).toBe("full"); });
  it("mantém o acesso pago apenas dentro da validade", () => { const paid = { ...trial, paid_until: "2027-02-01T19:00:00Z" }; expect(accessState(paid, false, now)).toBe("paid"); expect(accessState(paid, false, Date.parse(paid.paid_until))).toBe("expired"); });
  it("recusa retorno a domínio externo ou preview", () => { expect(checkoutOrigin("https://evil.example")).toBe("https://www.meucbfpm.sbs"); expect(checkoutOrigin("https://id-preview--other.lovable.app")).toBe("https://www.meucbfpm.sbs"); expect(checkoutOrigin("https://meucbfpm.sbs")).toBe("https://meucbfpm.sbs"); });
  it("confirma apenas pagamento real com vendedor, pedido, valor e moeda corretos", () => {
    const order = { id: "00000000-0000-4000-8000-000000000001", total_cents: 7470 };
    const payment = { id: 123, external_reference: order.id, transaction_amount: 74.7, currency_id: "BRL", collector_id: 723825259, live_mode: true, status: "approved" };
    expect(validStudyPayment(payment, order)).toBe(true);
    for (const changed of [{ live_mode: false }, { collector_id: 999 }, { external_reference: "outro-pedido" }, { transaction_amount: 24.9 }, { currency_id: "USD" }]) expect(validStudyPayment({ ...payment, ...changed }, order)).toBe(false);
  });
});
