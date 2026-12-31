import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, BarChart3, BookMarked, BookOpen, Check, CheckCircle2, ClipboardCheck, Flame, Layers, LockKeyhole, Sparkles, Target, Trophy } from "lucide-react";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "MEUCBFPM — sua preparação, com direção" },
      { name: "description", content: "Pratique questões por assunto, revise com resumos e IA, faça o Provão e acompanhe sua evolução. Sua preparação para o CBFPM em um só lugar." },
      { property: "og:title", content: "MEUCBFPM — sua preparação, com direção" },
      { property: "og:description", content: "Questões, resumos, simulados e inteligência artificial para transformar sua rotina de estudos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.meucbfpm.sbs/" }],
  }),
  component: Index,
});

const resources = [
  { icon: BookOpen, name: "Estudar", detail: "Vá direto ao assunto. Pratique com correção imediata e volte às questões que errou.", tag: "PRÁTICA DIRECIONADA" },
  { icon: Sparkles, name: "Meu Assistente", detail: "Crie 10 questões com IA sobre o assunto escolhido ou a partir de um PDF.", tag: "NOVOS DESAFIOS" },
  { icon: ClipboardCheck, name: "Provão", detail: "Teste sua preparação em um simulado de 50 questões e veja quais matérias merecem atenção.", tag: "PREPARAÇÃO EM AÇÃO" },
  { icon: BookMarked, name: "Resumos", detail: "Revise matéria e assunto com resumos gerados por IA e leve o conteúdo em PDF.", tag: "REVISÃO COM FOCO" },
  { icon: BarChart3, name: "Desempenho", detail: "Entenda seus acertos e erros com gráficos pessoais e acompanhe sua evolução.", tag: "CLAREZA PARA EVOLUIR" },
  { icon: Trophy, name: "Ranking", detail: "Acompanhe seus acertos e a sequência flamejante. Transforme constância em motivação.", tag: "CADA ACERTO CONTA" },
];

function Index() {
  return (
    <div className="home-page min-h-screen bg-background">
      <a href="#conteudo" className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">Ir para o conteúdo</a>
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-2.5 font-serif text-lg font-semibold tracking-tight"><BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />MEUCBFPM</div>
          <div className="flex items-center gap-8">
            <a href="#recursos" className="home-text-link hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline">Conheça a plataforma</a>
            <Button asChild variant="outline" className="home-button home-button-outline gap-2"><Link to="/auth">Entrar <ArrowUpRight className="h-4 w-4" /></Link></Button>
          </div>
        </div>
      </header>
      <main id="conteudo">
        <section className="home-intro relative overflow-hidden border-b border-border/60">
          <div className="home-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:py-24">
            <div className="animate-rise-in">
              <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary sm:text-xs"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Seu espaço de preparação para o CBFPM</p>
              <h1 className="max-w-xl font-serif text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.4rem]">Não basta estudar.<br /><span className="text-primary">Estude com direção.</span></h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">Da primeira questão à revisão final. Reúna prática, inteligência artificial e seu desempenho em uma rotina que faz sentido.</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="home-button home-button-primary h-12 gap-3 px-6"><Link to="/auth">Acessar minha conta <ArrowRight className="h-4 w-4" /></Link></Button>
                <a href="#recursos" className="home-text-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary">Explorar os recursos <ArrowUpRight className="h-4 w-4" /></a>
              </div>
              <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground"><LockKeyhole className="h-3.5 w-3.5" />Acesso com a conta fornecida pelo administrador.</p>
            </div>
            <div className="home-preview relative rounded-2xl border border-primary/20 bg-card/80 p-4 sm:p-6" aria-label="Ilustração dos recursos de estudo">
              <div className="mb-5 flex items-center justify-between gap-2 border-b border-border/60 pb-4"><span className="flex items-center gap-2 text-sm font-semibold"><Layers className="h-4 w-4 text-primary" />Sua próxima conquista</span><span className="text-[10px] uppercase tracking-widest text-muted-foreground">Demonstração</span></div>
              <div className="rounded-xl border bg-background/70 p-5">
                <div className="flex items-center justify-between gap-2 text-xs"><span className="text-primary">ESTUDAR / REVISAR / EVOLUIR</span><Target className="h-4 w-4 text-muted-foreground" /></div>
                <p className="mt-4 font-serif text-lg leading-snug">Uma rotina de estudos com um próximo passo claro.</p>
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center gap-3 rounded-lg border border-border/70 p-3 text-sm text-muted-foreground"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs">01</span>Escolher a matéria e o assunto</div>
                  <div className="flex items-center gap-3 rounded-lg border border-primary/50 bg-primary/10 p-3 text-sm"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary text-primary-foreground"><Check className="h-4 w-4" /></span>Praticar e entender cada resposta</div>
                  <div className="flex items-center gap-3 rounded-lg border border-border/70 p-3 text-sm text-muted-foreground"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs">03</span>Revisar o que precisa melhorar</div>
                </div>
                <p className="mt-4 flex items-center gap-2 text-xs text-chart-2"><CheckCircle2 className="h-4 w-4" />Correção imediata. Aprendizado a cada questão.</p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border bg-background/50 p-4"><BarChart3 className="mb-3 h-5 w-5 text-primary" /><p className="text-sm font-semibold">Veja sua evolução</p><p className="mt-1 text-xs text-muted-foreground">Seu desempenho, por matéria.</p><div className="mt-3 flex h-9 items-end gap-1.5" aria-hidden="true">{[25, 45, 35, 60, 50, 75, 90, 100].map((height, i) => <span key={i} className="flex-1 rounded-t-sm bg-primary/40" style={{ height: `${height}%` }} />)}</div></div>
                <div className="flex flex-col justify-between rounded-xl border border-chart-3/20 bg-chart-3/5 p-4"><Flame className="h-6 w-6 text-chart-3" /><div><p className="text-sm font-semibold">Mantenha o ritmo</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Acertos seguidos acendem sua sequência flamejante.</p></div></div>
              </div>
            </div>
          </div>
        </section>
        <section id="recursos" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Tudo no mesmo lugar</p><h2 className="mt-3 max-w-xl font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Uma preparação completa.<br />Do seu jeito.</h2></div><p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Escolha como praticar, aprofunde o conteúdo e descubra onde concentrar seus esforços.</p></div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border/60 sm:grid-cols-2 lg:grid-cols-3">{resources.map(({ icon: Icon, name, detail, tag }) => <article key={name} className="bg-background p-6 transition-colors hover:bg-card/60 sm:p-7"><div className="mb-6 flex items-center justify-between"><Icon className="h-6 w-6 text-primary" aria-hidden="true" /><span className="text-[9px] font-semibold tracking-widest text-muted-foreground">{tag}</span></div><h3 className="font-serif text-lg font-semibold">{name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p></article>)}</div>
        </section>
        <section className="border-y border-border/60 bg-card/25">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Um passo de cada vez</p>
            <div className="mt-7 grid gap-8 md:grid-cols-3">{[
              { number: "01", title: "Defina seu foco", text: "Escolha a matéria e o assunto que quer dominar." },
              { number: "02", title: "Pratique e revise", text: "Resolva questões, entenda os erros e reforce com resumos." },
              { number: "03", title: "Acompanhe e ajuste", text: "Use seu desempenho para decidir o próximo desafio." },
            ].map(({ number, title, text }) => <div key={number} className="flex gap-4"><span className="font-serif text-3xl font-semibold text-primary/50">{number}</span><div><h3 className="font-serif text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></div>)}</div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20"><div className="home-intro rounded-2xl border border-primary/20 p-7 text-center sm:p-12"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">O próximo passo é seu</p><h2 className="mt-4 font-serif text-2xl font-semibold sm:text-3xl">Transforme estudo em evolução.</h2><p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">Entre na sua conta, escolha seu foco e continue sua preparação no MEUCBFPM.</p><Button asChild size="lg" className="home-button home-button-primary mt-7 gap-3"><Link to="/auth">Começar a estudar <ArrowRight className="h-4 w-4" /></Link></Button></div></section>
      </main>
      <footer className="border-t border-border/60"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:px-8"><p><span className="font-semibold text-foreground">MEUCBFPM</span> · Pratique. Revise. Evolua.</p><p>Seu espaço de estudos para o CBFPM.</p></div></footer>
    </div>
  );
}
