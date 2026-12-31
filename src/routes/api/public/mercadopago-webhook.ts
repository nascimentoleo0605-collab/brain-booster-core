import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
export const Route = createFileRoute("/api/public/mercadopago-webhook")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => handleNotification(request),
      GET: async ({ request }) => handleNotification(request),
    },
  },
});
async function handleNotification(request: Request) {
  const query = new URL(request.url).searchParams;
  const type = query.get("type") ?? query.get("topic");
  const raw = query.get("data.id") ?? query.get("id");
  const id = z
    .string()
    .regex(/^\d{1,30}$/)
    .safeParse(raw);
  if (type !== "payment" || !id.success) return new Response("ok");
  try {
    // Unsigned notifications are triggers only. Fetch the payment and verify
    // seller, live mode, stored order, amount and currency before any write.
    const { confirmStudyPayment } = await import("@/lib/payments.server");
    await confirmStudyPayment(id.data);
    return new Response("ok");
  } catch (e) {
    console.error(
      "Falha ao confirmar notificação de pagamento",
      e instanceof Error ? e.message : "erro",
    );
    return new Response("retry", { status: 500 });
  }
}
