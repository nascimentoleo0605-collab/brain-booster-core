import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getStudyAccess } from "@/lib/access.functions";
import { Button } from "@/components/ui/button";
import { Clock3 } from "lucide-react";
export function StudyAccessBanner({ userId }: { userId: string }) {
  const get = useServerFn(getStudyAccess);
  const { data, error } = useQuery({
    queryKey: ["study-access", userId],
    queryFn: () => get(),
    refetchInterval: 30_000,
  });
  if (error)
    return (
      <p role="alert" className="mb-5 text-sm text-destructive">
        Não foi possível conferir seu acesso. Atualize a página.
      </p>
    );
  if (!data || data.state === "full" || data.state === "paid") return null;
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/5 p-4">
      <div>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Clock3 className="h-4 w-4 text-primary" />
          {data.state === "expired" ? "Seu teste terminou" : "Seu teste gratuito está ativo"}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          {data.state === "expired"
            ? "Escolha uma assinatura para continuar. Seus resultados foram preservados."
            : `${data.row?.trial_answers ?? 0}/30 respostas · Assistente ${data.row?.assistant_used ?? 0}/1 · Resumos ${data.row?.summary_used ?? 0}/1 · até ${new Date(data.row!.trial_until).toLocaleString("pt-BR")}. Provão exclusivo para assinantes.`}
        </p>
      </div>
      <Button asChild size="sm">
        <Link to="/assinatura">Escolher assinatura</Link>
      </Button>
    </div>
  );
}
