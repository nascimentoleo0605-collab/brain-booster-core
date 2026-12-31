import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
const LIMIT_MSG = "Você atingiu o limite de 50 questões por dia no Meu Assistente. Volte amanhã!";
import { generateProvaoBatch, gatewayError, isTerminalAiError, type ReferenceQuestion } from "./provao.server";

export const generateAiQuiz = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ subject: z.string().min(1).max(120), topic: z.string().max(120).nullable(), count: z.union([z.literal(10), z.literal(20), z.literal(30)]).default(10) }).parse(d))
  .handler(async ({ data, context }) => {
    const { withTrialGeneration } = await import("./access.server");
    return withTrialGeneration(context, "assistant", async () => {
    const lim = await import("./daily-limit.server");
    if (data.topic) {
      // Prefer admin-provided study material so questions differ from the bank.
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const mq = supabaseAdmin.from("subject_materials").select("topic,content").eq("subject", data.subject).eq("topic", data.topic).limit(20);
      const { data: mats } = await mq;
      if (mats && mats.length) {
        // Random 25k window keeps cost low while covering the whole PDF across runs.
        const full = mats.map((m) => m.content).join("\n\n");
        const start = full.length > 25_000 ? Math.floor(Math.random() * (full.length - 25_000)) : 0;
        const material = full.slice(start, start + 25_000);
        if (material.length >= 200) {
          const apiKey = process.env["LOVABLE_API_KEY"];
          if (!apiKey) throw new Error("A geração por IA não está configurada.");
          const { generateFromMaterial } = await import("./ai-quiz.server");
          const qs = await generateFromMaterial(apiKey, material, data.count);
          await lim.recordUsage(context.userId, "assistant", qs.length);
          return qs.map((x, i) => ({ id: `${i}`, ...x, subject: data.subject, topic: x.topic || data.topic || "" }));
        }
      }
    }
    let q = context.supabase.from("questions").select("id,subject,topic,statement,options,correct_index,explanation").eq("subject", data.subject).limit(300);
    if (data.topic) q = q.eq("topic", data.topic);
    const { data: rows, error } = await q;
    if (error) throw new Error("Não foi possível ler as questões de referência.");
    const refs: ReferenceQuestion[] = [];
    for (const r of rows ?? []) {
      if (!Array.isArray(r.options) || r.options.length < 2 || !r.statement || typeof r.options[r.correct_index] !== "string") continue;
      refs.push({ sourceId: r.id, subject: r.subject ?? "", topic: r.topic ?? "", statement: r.statement, options: r.options as string[], correct_index: r.correct_index, explanation: r.explanation ?? "" });
    }
    if (refs.length === 0) throw new Error("Ainda não há questões cadastradas para este assunto.");
    for (let i = refs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [refs[i], refs[j]] = [refs[j]!, refs[i]!]; }
    const picked = Array.from({ length: data.count }, (_, i) => refs[i % refs.length]!);
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) throw new Error("A geração por IA não está configurada.");
    const tagged = picked.map((r, i) => ({ ...r, sourceId: `${r.sourceId}-${i}` }));
    const chunks = Array.from({ length: Math.ceil(tagged.length / 10) }, (_, i) => tagged.slice(i * 10, i * 10 + 10));
    const settled = await Promise.allSettled(chunks.map(async (c) => { try { return await generateProvaoBatch(apiKey, c); } catch (e) { if (isTerminalAiError(e)) throw e; return await generateProvaoBatch(apiKey, c); } }));
    const questions = settled.flatMap((r) => r.status === "fulfilled" ? r.value : []);
    if (!questions.length) { const failed = settled.find((r) => r.status === "rejected"); throw failed && failed.reason instanceof Error ? failed.reason : new Error("A IA não conseguiu gerar as questões. Tente novamente."); }
    await lim.recordUsage(context.userId, "assistant", questions.length);
    return questions.map((x, i) => ({ id: `${i}`, ...x }));
    });
  });

export const generateAiQuizFromMaterial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ material: z.string().min(200, "O PDF tem pouco texto legível.").max(200_000), count: z.union([z.literal(10), z.literal(20), z.literal(30)]).default(10) }).parse(d))
  .handler(async ({ data, context }) => {
    const { withTrialGeneration } = await import("./access.server");
    return withTrialGeneration(context, "assistant", async () => {
    const lim = await import("./daily-limit.server");
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) throw new Error("A geração por IA não está configurada.");
    const { generateFromMaterial } = await import("./ai-quiz.server");
    const qs = await generateFromMaterial(apiKey, data.material.slice(0, 25_000), data.count);
    await lim.recordUsage(context.userId, "assistant", qs.length);
    return qs.map((x, i) => ({ id: `${i}`, ...x }));
    });
  });
