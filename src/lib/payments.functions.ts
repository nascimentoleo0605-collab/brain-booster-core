import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
export const createStudyCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        plan: z.enum(["mensal", "trimestral", "semestral", "anual"]),
        origin: z.string().max(300),
      })
      .parse(d),
  )
  .handler(async ({ context, data }) => {
    const { beginStudyCheckout } = await import("./payments.server");
    return beginStudyCheckout(context.userId, data.plan, data.origin);
  });
export const syncStudyOrders = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { syncOrders } = await import("./payments.server");
    return syncOrders(context.userId);
  });
