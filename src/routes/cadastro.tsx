import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { claimSession } from "@/lib/session-lock.functions";
import { getStudyAccess } from "@/lib/access.functions";
import { MIN_PASSWORD_LENGTH, passwordSchema } from "@/lib/password";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
export const Route = createFileRoute("/cadastro")({
  staticData: { sitemap: false },
  validateSearch: (s: Record<string, unknown>): { plano?: string } =>
    typeof s["plano"] === "string" ? { plano: s["plano"] } : {},
  head: () => ({
    meta: [
      { title: "Teste grátis de 24h | MEUCBFPM" },
      {
        name: "description",
        content:
          "Crie sua conta para experimentar o MEUCBFPM por 24 horas com questões e ferramentas de IA.",
      },
      { property: "og:title", content: "Teste grátis de 24h | MEUCBFPM" },
      {
        property: "og:description",
        content: "Cadastro gratuito na plataforma de estudos MEUCBFPM.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Signup,
});
function Signup() {
  const { plano } = Route.useSearch();
  const navigate = useNavigate();
  const claim = useServerFn(claimSession),
    access = useServerFn(getStudyAccess);
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false),
    [sent, setSent] = useState(false),
    [error, setError] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const input = z
        .object({
          name: z.string().trim().min(2).max(120),
          email: z.string().trim().email().max(255),
          password: passwordSchema,
        })
        .parse({ name, email, password });
      const { data, error: err } = await supabase.auth.signUp({
        email: input.email,
        password: input.password,
        options: {
          data: { full_name: input.name },
          emailRedirectTo: "https://www.meucbfpm.sbs/auth",
        },
      });
      if (err) throw new Error(err.message);
      if (data.session) {
        await claim();
        await access();
        if (plano) await navigate({ to: "/assinatura", search: { plano } });
        else await navigate({ to: "/painel" });
      } else {
        setSent(true);
        setPassword("");
      }
    } catch (e) {
      setError(
        e instanceof z.ZodError
          ? "Confira seu nome, e-mail e senha (mínimo de 6 caracteres)."
          : e instanceof Error
            ? e.message
            : "Não foi possível criar sua conta.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="min-h-screen bg-background px-5 py-12">
      <div className="mx-auto max-w-md">
        <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
        <div className="mt-6 rounded-xl border border-primary/25 bg-card/40 p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            MEUCBFPM · Teste gratuito
          </p>
          <h1 className="mt-4 font-serif text-2xl font-semibold">Comece suas 24 horas.</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            30 respostas, uma geração do Meu Assistente e um resumo com IA. Sem Provão e sem cartão.
            O prazo começa no primeiro acesso.
          </p>
          {sent ? (
            <div role="status" className="mt-6 space-y-4">
              <Mail className="h-7 w-7 text-primary" />
              <h2 className="font-semibold">Confira seu e-mail</h2>
              <p className="text-sm text-muted-foreground">
                Enviamos um link para confirmar sua conta. Confira também o spam e entre com seu
                e-mail e a senha que você escolheu. Nunca enviamos sua senha por mensagem.
              </p>
              <Button asChild className="w-full">
                <Link to="/auth">Ir para o acesso</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-name">Nome completo</Label>
                <Input
                  id="signup-name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  maxLength={120}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email">E-mail</Label>
                <Input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Crie sua senha</Label>
                <Input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={MIN_PASSWORD_LENGTH}
                  maxLength={72}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Seu e-mail será seu login. Sua senha fica protegida.
              </p>
              <Button type="submit" className="h-12 w-full" disabled={busy}>
                {busy ? "Criando conta…" : "Criar minha conta grátis"}
              </Button>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <p className="text-center text-sm text-muted-foreground">
                Já tem conta?{" "}
                <Link to="/auth" className="text-primary">
                  Entrar
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
