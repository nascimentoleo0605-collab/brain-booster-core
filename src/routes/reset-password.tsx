import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { MIN_PASSWORD_LENGTH } from "@/lib/password";
export const Route = createFileRoute("/reset-password")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Nova senha | MEUCBFPM" },
      { name: "description", content: "Defina sua nova senha de acesso ao MEUCBFPM." },
      { property: "og:title", content: "Nova senha | MEUCBFPM" },
      { property: "og:description", content: "Recuperação segura do acesso ao MEUCBFPM." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Reset,
});
function Reset() {
  const [recovery, setRecovery] = useState(false),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false),
    [done, setDone] = useState(false),
    [error, setError] = useState("");
  useEffect(() => {
    setRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery");
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-md rounded-xl border bg-card p-7">
        <h1 className="font-serif text-2xl">Defina sua nova senha</h1>
        {done ? (
          <>
            <p className="mt-4 text-primary">Sua senha foi alterada.</p>
            <Button asChild className="mt-5">
              <Link to="/auth">Entrar</Link>
            </Button>
          </>
        ) : recovery ? (
          <form
            className="mt-5 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              const { error } = await supabase.auth.updateUser({ password });
              setBusy(false);
              if (error) setError(error.message);
              else setDone(true);
            }}
          >
            <Label htmlFor="new-password">Nova senha</Label>
            <Input
              id="new-password"
              type="password"
              minLength={MIN_PASSWORD_LENGTH}
              maxLength={72}
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button disabled={busy} type="submit">
              {busy ? "Salvando…" : "Salvar nova senha"}
            </Button>
            {error && (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            )}
          </form>
        ) : (
          <>
            <p className="mt-4 text-muted-foreground">
              Abra o link recebido no e-mail para redefinir sua senha.
            </p>
            <Link to="/auth" className="mt-5 block text-primary">
              Voltar ao acesso
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
