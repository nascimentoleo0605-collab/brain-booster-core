import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  MessageCircle,
} from "lucide-react";
import {
  SALES_PLANS,
  money,
  planTotal,
  planDiscount,
  dailyCents,
  whatsappMessage,
} from "@/lib/sales";
import { getStudyAccess } from "@/lib/access.functions";
import { createStudyCheckout, syncStudyOrders } from "@/lib/payments.functions";
export const Route = createFileRoute("/assinatura")({
  staticData: { sitemap: false },
  validateSearch: (s: Record<string, unknown>): { plano?: string } =>
    typeof s["plano"] === "string" ? { plano: s["plano"] } : {},
  head: () => ({
    meta: [
      { title: "Sua assinatura | MEUCBFPM" },
      {
        name: "description",
        content:
          "Escolha seu plano MEUCBFPM e continue sua preparação com questões, resumos e simulados.",
      },
      { property: "og:title", content: "Sua assinatura | MEUCBFPM" },
      { property: "og:description", content: "Planos de acesso à plataforma de estudos MEUCBFPM." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Subscription,
});
function Subscription() {
  const { plano } = Route.useSearch();
  const plan = SALES_PLANS.find((p) => p.id === plano) ?? SALES_PLANS[0];
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const qc = useQueryClient();
  const checkout = useServerFn(createStudyCheckout);
  const sync = useServerFn(syncStudyOrders);
  const accessFn = useServerFn(getStudyAccess);
  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => setSignedIn(!!data.user));
  }, []);
  const access = useQuery({
    queryKey: ["study-access"],
    queryFn: () => accessFn(),
    enabled: signedIn === true,
    refetchInterval: 30_000,
  });
  const reconcile = useMutation({
    mutationFn: () => sync(),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["study-access"] });
    },
  });
  useEffect(() => {
    if (signedIn) reconcile.mutate();
  }, [signedIn]);
  const payment = useMutation({
    mutationFn: () => checkout({ data: { plan: plan.id, origin: window.location.origin } }),
    onSuccess: (r) => {
      window.location.assign(r.url);
    },
  });
  return (
    <main className="home-page min-h-screen bg-background px-5 py-10">
      <div className="mx-auto max-w-lg">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Voltar à página inicial
        </Link>
        <div className="mt-8 rounded-2xl border border-primary/25 bg-card/40 p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">MEUCBFPM</p>
          <h1 className="mt-4 font-serif text-3xl font-semibold">Sua preparação continua.</h1>
          <p className="mt-4 text-muted-foreground">
            Plano {plan.name.toLowerCase()} · {plan.months} {plan.months === 1 ? "mês" : "meses"} de
            acesso
          </p>
          <p className="mt-5 font-serif text-4xl font-semibold text-primary">
            {money(planTotal(plan))}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Equivalente a {money(plan.monthlyCents)}/mês. Pagamento do período completo.
          </p>
          <p className="mt-3 text-sm text-primary">
            {planDiscount(plan)}% de economia em relação ao mensal · ≈ {money(dailyCents(plan))}
            /dia*
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            Todos os recursos incluídos. *Estimativa com meses de 30 dias.
          </p>
          <p className="mt-6 flex gap-3 text-sm text-muted-foreground">
            <CreditCard className="h-5 w-5 shrink-0" />
            Pix ou cartão parcelado no Mercado Pago. Eventuais juros são exibidos antes da
            confirmação.
          </p>
          {signedIn === null ? (
            <p className="mt-6 text-sm">Conferindo sua conta…</p>
          ) : signedIn ? (
            <>
              <Button
                className="home-button home-button-primary mt-7 h-12 w-full gap-2"
                disabled={payment.isPending}
                onClick={() => payment.mutate()}
              >
                {payment.isPending ? "Preparando pagamento…" : "Continuar para o Mercado Pago"}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="mt-3 w-full"
                disabled={reconcile.isPending}
                onClick={() => reconcile.mutate()}
              >
                {reconcile.isPending ? "Conferindo pagamento…" : "Já paguei: verificar acesso"}
              </Button>
              {access.data?.state === "paid" && (
                <p className="mt-5 flex items-center gap-2 text-sm text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  Assinatura ativa até{" "}
                  {new Date(access.data.row!.paid_until!).toLocaleDateString("pt-BR")}.
                </p>
              )}
              <Button asChild variant="ghost" className="mt-3 w-full">
                <Link to="/painel">Ir para a área de estudos</Link>
              </Button>
            </>
          ) : (
            <>
              <p className="mt-6 flex items-center gap-2 text-sm">
                <LockKeyhole className="h-4 w-4" />
                Entre na sua conta antes de pagar.
              </p>
              <Button asChild className="mt-4 w-full">
                <Link to="/auth">Entrar na minha conta</Link>
              </Button>
              <Button asChild variant="outline" className="mt-3 w-full gap-2">
                <Link to="/cadastro" search={{ plano: plan.id }}>
                  <MessageCircle className="h-4 w-4" />
                  Criar minha conta grátis
                </Link>
              </Button>
            </>
          )}
          {(payment.error || reconcile.error || access.error) && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {(payment.error || reconcile.error || access.error)?.message}
            </p>
          )}
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            O acesso é liberado após a confirmação do pagamento, não apenas ao voltar do Mercado
            Pago. Sem renovação automática.
          </p>
        </div>
      </div>
    </main>
  );
}
