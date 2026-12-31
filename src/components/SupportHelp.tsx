import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { askSupport } from "@/lib/support.functions";
import { whatsappMessage } from "@/lib/sales";
import { MessageCircle, LifeBuoy } from "lucide-react";
// One-shot troubleshooting form, not a chat transcript or conversation composer.
export function SupportHelp() {
  const [signedIn, setSignedIn] = useState(false),
    [question, setQuestion] = useState("");
  const ask = useServerFn(askSupport);
  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => setSignedIn(!!data.user));
  }, []);
  const help = useMutation({ mutationFn: () => ask({ data: { question } }) });
  return (
    <div className="mt-3">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Tente a orientação automática. Se o problema continuar, fale diretamente com Leonardo.
      </p>
      {signedIn ? (
        <form
          className="mt-4 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            help.mutate();
          }}
        >
          <Label htmlFor="support-question">O que está acontecendo?</Label>
          <Textarea
            id="support-question"
            placeholder="Ex.: não consigo acessar meu resumo"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            minLength={5}
            maxLength={1200}
            required
            disabled={help.isPending}
          />
          <p className="text-[10px] text-muted-foreground">
            Não inclua senha, cartão ou outros dados sensíveis.
          </p>
          <Button type="submit" disabled={help.isPending} className="w-full gap-2">
            <LifeBuoy className="h-4 w-4" />
            {help.isPending ? "Preparando orientação…" : "Pedir ajuda à IA"}
          </Button>
          {help.data && (
            <p role="status" className="whitespace-pre-wrap text-sm leading-relaxed">
              {help.data.answer}
            </p>
          )}
          {help.error && (
            <p role="alert" className="text-sm text-destructive">
              {help.error.message}
            </p>
          )}
        </form>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          <Link to="/auth" className="text-primary">
            Entre na conta
          </Link>{" "}
          para usar o atendimento com IA. Para cadastro ou dificuldade de acesso, use o WhatsApp.
        </p>
      )}
      <Button asChild variant="outline" className="mt-4 w-full gap-2">
        <a
          href={whatsappMessage("Olá, Leonardo! Preciso de ajuda com o MEUCBFPM.")}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          Falar com Leonardo
        </a>
      </Button>
    </div>
  );
}
