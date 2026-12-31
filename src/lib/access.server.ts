import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { accessState } from "./access";
type Context = { userId: string; supabase: SupabaseClient<Database> };
export async function readStudyAccess(ctx: Context) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error: startError } = await supabaseAdmin.rpc("start_study_trial", { _user: ctx.userId });
  if (startError) throw new Error("Não foi possível iniciar seu teste.");
  const [{ data: admin, error: roleError }, { data: row, error }] = await Promise.all([
    ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" }),
    ctx.supabase
      .from("study_access")
      .select("legacy,trial_until,paid_until,trial_answers,assistant_used,summary_used")
      .eq("user_id", ctx.userId)
      .maybeSingle(),
  ]);
  if (error || roleError) throw new Error("Não foi possível consultar seu acesso.");
  return { state: accessState(row, !!admin), row };
}
export async function requirePaidStudy(ctx: Context) {
  const access = await readStudyAccess(ctx);
  if (access.state === "expired" || access.state === "trial")
    throw new Error("O Provão é exclusivo para assinantes. Escolha uma assinatura para continuar.");
}
export async function withTrialGeneration<T>(
  ctx: Context,
  kind: "assistant" | "summary",
  work: () => Promise<T>,
): Promise<T> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: reserved, error } = await supabaseAdmin.rpc("reserve_trial_generation", {
    _user: ctx.userId,
    _kind: kind,
  });
  if (error) throw new Error(error.message);
  try {
    return await work();
  } catch (e) {
    if (reserved) {
      const { error: releaseError } = await supabaseAdmin.rpc("release_trial_generation", {
        _user: ctx.userId,
        _kind: kind,
      });
      if (releaseError) console.error("Falha ao devolver geração de teste", releaseError.code);
    }
    throw e;
  }
}
