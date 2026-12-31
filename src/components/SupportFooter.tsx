import { useId } from "react";
import { ArrowUpRight, LifeBuoy, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupportHelp } from "@/components/SupportHelp";
import { whatsappMessage } from "@/lib/sales";

export function SupportFooter({ open = false, onToggle }: { open?: boolean; onToggle?: () => void }) {
  const panelId = useId();
  return (
    <div className="support-footer">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary"><LifeBuoy className="h-6 w-6" /></span>
          <div className="min-w-0">
            <p className="font-serif text-base font-semibold text-foreground">Precisa de uma mão?</p>
            <p className="mt-1 text-sm text-muted-foreground">Estamos aqui para ajudar você a continuar.</p>
          </div>
        </div>
        {onToggle ? (
          <Button variant="outline" className="support-footer-button gap-2" onClick={onToggle} aria-expanded={open} aria-controls={panelId}>
            {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
            {open ? "Fechar ajuda" : "Preciso de ajuda"}
          </Button>
        ) : (
          <Button asChild variant="outline" className="support-footer-button gap-2">
            <a href={whatsappMessage("Olá, Leonardo! Preciso de ajuda com o MEUCBFPM.")} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" /> Falar pelo WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        )}
      </div>
      {onToggle && open && (
        <section id={panelId} aria-label="Atendimento MEUCBFPM" className="mt-6 border-t border-border/70 pt-5">
          <h2 className="font-serif text-lg font-semibold">Atendimento MEUCBFPM</h2>
          <SupportHelp />
        </section>
      )}
    </div>
  );
}