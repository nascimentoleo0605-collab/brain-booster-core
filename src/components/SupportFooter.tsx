import { useId } from "react";
import { ArrowUpRight, LifeBuoy, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupportHelp } from "@/components/SupportHelp";
import { whatsappMessage } from "@/lib/sales";

export function SupportFooter({ open = false, onToggle }: { open?: boolean; onToggle?: () => void }) {
  const panelId = useId();
  return (
    <div className="support-footer">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
          <LifeBuoy aria-hidden="true" className="h-4 w-4 shrink-0" />
          <p className="text-sm font-medium">Ajuda</p>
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
        <section id={panelId} aria-label="Atendimento MEUCBFPM" className="mt-4 border-t border-border/70 pt-4">
          <h2 className="text-sm font-medium">Atendimento MEUCBFPM</h2>
          <SupportHelp />
        </section>
      )}
    </div>
  );
}