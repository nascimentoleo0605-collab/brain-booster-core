import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookMarked,
  BookOpen,
  Check,
  ClipboardCheck,
  Clock3,
  CreditCard,
  Flame,
  Layers,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { SupportHelp } from "@/components/SupportHelp";
import student from "@/assets/meucbfpm-student.asset.json";
import {
  SALES_PLANS,
  money,
  planTotal,
  planDiscount,
  dailyCents,
  whatsappMessage,
} from "@/lib/sales";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "MEUCBFPM — sua preparação para o CBFPM" },
      {
        name: "description",
        content:
          "Estude para o CBFPM da Brigada Militar do RS com questões, simulados, ranking e inteligência artificial. Conheça os planos a partir de R$ 21,90 por mês.",
      },
      { property: "og:title", content: "MEUCBFPM — sua preparação para o CBFPM" },
      {
        property: "og:description",
        content:
          "Da primeira questão à revisão final. Questões, simulados e IA para alunos da Brigada Militar do RS.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.meucbfpm.sbs/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.meucbfpm.sbs/" }],
  }),
  component: Index,
});
const resources = [
  {
    icon: BookOpen,
    name: "Questões por assunto",
    detail: "Escolha sua matéria, pratique com correção imediata e volte às questões que errou.",
  },
  {
    icon: BarChart3,
    name: "Desempenho e ranking",
    detail:
      "Encontre seus pontos de melhoria. Acompanhe acertos, evolução e sua posição entre os colegas.",
  },
  {
    icon: ClipboardCheck,
    name: "Simulados do Provão",
    detail:
      "Treine com 50 questões, receba sua nota e descubra quais matérias merecem mais atenção.",
  },
  {
    icon: Sparkles,
    name: "Meu Assistente",
    detail: "Gere 10 novas questões com IA sobre o assunto escolhido e aprenda com as explicações.",
  },
  {
    icon: BookMarked,
    name: "Resumos com IA",
    detail: "Transforme matéria e assunto em uma revisão direcionada. Exporte seu resumo em PDF.",
  },
  {
    icon: Flame,
    name: "Sequência flamejante",
    detail: "Cada acerto reforça seu ritmo. Mantenha a constância no Estudar e no Meu Assistente.",
  },
];
const faqs = [
  [
    "O que posso fazer nas 24 horas de teste?",
    "O teste inclui até 30 respostas, uma geração de questões no Meu Assistente e um resumo com IA. O Provão é exclusivo para assinantes. Crie sua conta gratuitamente, confirme o e-mail e comece seu teste de 24 horas.",
  ],
  [
    "O que acontece quando o teste acaba?",
    "Ao completar 24 horas, o acesso de teste termina. Você pode escolher um plano para continuar estudando; seus resultados permanecem na sua conta.",
  ],
  [
    "Como funciona o pagamento?",
    "O plano é pago pelo período completo: mensal R$ 34,90; trimestral R$ 89,70; semestral R$ 149,40; anual R$ 262,80. Você escolhe Pix ou cartão no Mercado Pago. Parcelas e eventuais juros são exibidos antes de confirmar. Não há renovação automática.",
  ],
  [
    "Como faço para acessar a plataforma?",
    "Entre pela Área do aluno com seu e-mail e a senha escolhida no cadastro. Se ainda não tem acesso, crie uma conta grátis antes de assinar.",
  ],
  [
    "Posso estudar por matéria e assunto?",
    "Sim. Você escolhe a matéria e o assunto, pratica no seu ritmo e acompanha seu desempenho individual.",
  ],
  [
    "O que posso fazer com inteligência artificial?",
    "O Meu Assistente cria novas questões sobre um assunto ou PDF. O gerador de Resumos prepara revisões que você pode baixar e estudar depois.",
  ],
  [
    "Como funciona o simulado do Provão?",
    "O simulado tem 50 questões, com foco no Módulo 3 e revisão dos Módulos 1 e 2. Ao concluir, você recebe nota e diagnóstico por matéria.",
  ],
];
function Index() {
  const [planId, setPlanId] = useState<string>("semestral");
  const [chat, setChat] = useState(false);
  const plan = SALES_PLANS.find((p) => p.id === planId) ?? SALES_PLANS[0];
  return (
    <div className="home-page sales-page min-h-screen bg-background">
      <a
        href="#conteudo"
        className="sr-only bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:z-50"
      >
        Ir para o conteúdo
      </a>
      <header className="sales-header sticky top-0 z-30 border-b border-border/60 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#conteudo"
            className="flex items-center gap-2.5 font-serif text-lg font-semibold tracking-tight"
          >
            <BookOpen className="h-6 w-6 text-primary" />
            MEUCBFPM
          </a>
          <nav
            aria-label="Navegação da página"
            className="hidden items-center gap-7 text-sm text-muted-foreground md:flex"
          >
            {[
              ["Início", "conteudo"],
              ["Recursos", "recursos"],
              ["Planos", "planos"],
              ["Dúvidas", "duvidas"],
            ].map(([name, id]) => (
              <a key={id} href={`#${id}`} className="home-text-link hover:text-primary">
                {name}
              </a>
            ))}
          </nav>
          <Button asChild variant="outline" className="home-button home-button-outline gap-2">
            <Link to="/auth">
              <UserRound className="h-4 w-4" />
              Área do aluno
            </Link>
          </Button>
        </div>
      </header>
      <main id="conteudo">
        <section className="sales-hero relative isolate overflow-hidden border-b border-border/60">
          <img
            src={student.url}
            alt="Imagem ilustrativa de um aluno com roupa cáqui estudando em uma biblioteca"
            width={1792}
            height={1008}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
          />
          <div className="sales-hero-shade absolute inset-0 -z-10" />
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
            <div className="max-w-[620px] animate-rise-in">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <ShieldCheck className="h-5 w-5" />
                Para alunos da Brigada Militar do RS
              </p>
              <h1 className="mt-7 font-serif text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.8rem]">
                Sua preparação
                <br />
                para o <span className="text-primary">CBFPM.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/85 sm:text-lg">
                Resolva questões dos três módulos, treine para o Provão e crie resumos com IA para
                chegar mais preparado às provas.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="home-button home-button-primary h-13 gap-3 px-6"
                >
                  <a href="#planos">
                    Conhecer o teste de 24h <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="home-button home-button-outline h-13 bg-background/40"
                >
                  <a href="#demonstracao">
                    Ver a plataforma <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
              <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <LockKeyhole className="h-3.5 w-3.5" />
                Seu estudo, seu desempenho, sua evolução.
              </p>
            </div>
          </div>
        </section>
        <section
          className="border-b border-border/60 bg-card/25"
          aria-label="Destaques da plataforma"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-9 sm:px-8 lg:grid-cols-4">
            {[
              { icon: BookOpen, label: "1.200+", text: "Questões no banco" },
              { icon: Layers, label: "3 módulos", text: "Matérias organizadas" },
              { icon: ClipboardCheck, label: "Simulados", text: "No formato do Provão" },
              { icon: Sparkles, label: "IA integrada", text: "Questões e resumos" },
            ].map(({ icon: Icon, label, text }) => (
              <div key={label} className="flex items-center gap-4">
                <Icon className="h-7 w-7 shrink-0 text-primary" />
                <div>
                  <p className="font-serif text-lg font-semibold sm:text-xl">{label}</p>
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section
          id="recursos"
          className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
        >
          <p className="sales-eyebrow">Recursos da plataforma</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Da primeira questão à revisão final.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground">
            Menos tempo decidindo como estudar. Mais prática, clareza e foco no que você precisa
            aprender.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map(({ icon: Icon, name, detail }) => (
              <article
                key={name}
                className="sales-feature rounded-xl border border-border/70 bg-card/25 p-6"
              >
                <Icon className="mb-5 h-6 w-6 text-primary" />
                <h3 className="font-serif text-base font-semibold">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="demonstracao" className="scroll-mt-24 border-y border-border/60 bg-card/20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="sales-eyebrow">Seu próximo passo, mais claro</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight">
                Não estude no escuro.
                <br />
                <span className="text-primary">Veja sua evolução.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Seu painel reúne as respostas do Estudar, do Meu Assistente e dos Provões
                concluídos. Entenda onde está acertando e o que revisar.
              </p>
              <a
                href="#planos"
                className="home-text-link mt-6 inline-flex items-center gap-3 text-sm font-semibold text-primary"
              >
                Escolher meu plano <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div
              className="home-preview rounded-xl border border-primary/20 bg-background p-5 sm:p-7"
              aria-label="Demonstração ilustrativa do painel"
            >
              <div className="flex items-center justify-between border-b pb-4">
                <span className="flex items-center gap-2 text-sm">
                  <BookOpen className="h-4 w-4 text-primary" />
                  MEUCBFPM
                </span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Dados ilustrativos
                </span>
              </div>
              <div className="home-intro mt-5 rounded-lg border border-primary/20 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                  Sua rotina de estudos
                </p>
                <p className="mt-2 font-serif text-xl font-semibold">
                  Olá, <span className="text-primary">Estudante</span>
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Cada questão é um passo na sua preparação.
                </p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["Respondidas", "120"],
                  ["Acertos", "96"],
                  ["Aproveitamento", "80%"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border bg-card/30 p-3">
                    <p className="text-[10px] text-muted-foreground">{label}</p>
                    <p className="mt-2 font-serif text-xl text-primary">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-4">
                {[
                  ["Módulo 1", 68],
                  ["Módulo 2", 82],
                  ["Módulo 3", 90],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-2 flex justify-between text-xs">
                      <span>{label}</span>
                      <span className="text-primary">{value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section
          id="planos"
          className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2"
        >
          <div>
            <p className="sales-eyebrow flex items-center gap-2">
              <Clock3 className="h-4 w-4" />
              Teste gratuito
            </p>
            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Experimente o<br />
              <span className="text-primary">MEUCBFPM por 24h.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Conheça o banco de questões e experimente os dois geradores de IA antes de assinar.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              {[
                "Responda até 30 questões",
                "Gere uma lista de questões com IA",
                "Crie um resumo com IA",
              ].map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" />
                  {text}
                </li>
              ))}
              <li className="flex items-center gap-3 text-muted-foreground">
                <LockKeyhole className="h-5 w-5" />O Provão é exclusivo para assinantes
              </li>
            </ul>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="home-button home-button-outline mt-8 gap-2"
            >
              <Link to="/cadastro">
                <UserRound className="h-4 w-4" />
                Começar teste grátis
              </Link>
            </Button>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-muted-foreground">
              Crie sua conta, confirme o e-mail e entre. Suas 24 horas começam no primeiro acesso.
              Depois, escolha uma assinatura para continuar.
            </p>
          </div>
          <div className="rounded-2xl border border-primary/20 bg-card/40 p-6 sm:p-8">
            <h3 className="font-serif text-xl font-semibold">Escolha sua assinatura</h3>
            <div
              role="radiogroup"
              aria-label="Plano de assinatura"
              className="mt-6 grid grid-cols-2 gap-3"
            >
              {SALES_PLANS.map((p) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={p.id === plan.id}
                  key={p.id}
                  onClick={() => setPlanId(p.id)}
                  className={`sales-plan relative rounded-xl border p-4 text-left ${p.id === plan.id ? "border-primary bg-primary/10" : "border-border bg-background/40"}`}
                >
                  {p.id === "semestral" && (
                    <span className="mb-3 block w-fit rounded-full bg-primary px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-primary-foreground">
                      Recomendado
                    </span>
                  )}
                  {p.id === "anual" && (
                    <span className="mb-3 block w-fit rounded-full border border-chart-2/40 bg-chart-2/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-chart-2">
                      Maior economia
                    </span>
                  )}
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <span
                      className={`h-3 w-3 rounded-full border ${p.id === plan.id ? "border-primary bg-primary" : "border-muted-foreground"}`}
                    />
                    {p.name}
                  </span>
                  <span className="mt-3 block font-serif text-2xl font-semibold">
                    {money(p.monthlyCents)}
                    <span className="ml-1 font-sans text-xs font-normal text-muted-foreground">
                      /mês
                    </span>
                  </span>
                  <span className="mt-2 block text-xs text-muted-foreground">
                    {p.id === "mensal" ? (
                      "Preço de referência"
                    ) : (
                      <>
                        <span className="mr-2 line-through">
                          {money(SALES_PLANS[0].monthlyCents)}
                        </span>
                        <strong className="text-primary">{planDiscount(p)}% de economia</strong>
                      </>
                    )}
                  </span>
                  <span className="mt-2 block text-xs text-muted-foreground">
                    ≈ {money(dailyCents(p))}/dia*
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
              <Check className="h-4 w-4" />
              Todos os recursos em todos os planos.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              O semestral equilibra preço e tempo de preparação. O anual oferece a maior economia.
            </p>
            <div className="mt-6 flex items-center justify-between gap-3 border-y py-5">
              <div>
                <p className="text-sm">
                  Total por {plan.months} {plan.months === 1 ? "mês" : "meses"}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Acesso por todo o período escolhido.
                </p>
              </div>
              <p
                data-testid="plan-total"
                className="font-serif text-2xl font-semibold text-primary"
              >
                {money(planTotal(plan))}
              </p>
            </div>
            <p className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <CreditCard className="mt-1 h-5 w-5 shrink-0 text-primary" />
              Pague o total via Pix ou parcele no cartão. Confira as condições no Mercado Pago.
            </p>
            <Button
              asChild
              size="lg"
              className="home-button home-button-primary mt-6 h-12 w-full gap-3"
            >
              <Link to="/assinatura" search={{ plano: plan.id }}>
                Quero o plano {plan.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Sem renovação automática. Conta de aluno necessária. *Custo diário estimado
              considerando meses de 30 dias.
            </p>
          </div>
        </section>
        <section id="duvidas" className="scroll-mt-24 border-t border-border/60">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="sales-eyebrow">Antes de começar</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold">Dúvidas frequentes</h2>
              <button
                onClick={() => setChat(true)}
                className="home-text-link mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                <MessageCircle className="h-4 w-4" />
                Falar com o atendimento
              </button>
            </div>
            <Accordion type="single" collapsible>
              {faqs.map(([question, answer], i) => (
                <AccordionItem value={String(i)} key={question}>
                  <AccordionTrigger className="text-left text-base">{question}</AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:px-8">
          <p>
            <span className="font-semibold text-foreground">MEUCBFPM</span> · Pratique. Revise.
            Evolua.
          </p>
          <p>Plataforma independente. Sem vínculo oficial com a Brigada Militar.</p>
        </div>
      </footer>
      {chat && (
        <aside
          aria-label="Atendimento MEUCBFPM"
          className="fixed bottom-24 right-5 z-40 max-h-[70vh] overflow-y-auto w-[min(380px,calc(100vw-40px))] rounded-xl border border-primary/30 bg-popover p-5 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <p className="font-semibold">Atendimento MEUCBFPM</p>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setChat(false)}
              aria-label="Fechar atendimento"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <SupportHelp />
        </aside>
      )}
      <Button
        size="icon"
        className="home-button fixed bottom-5 right-5 z-40 h-13 w-13 rounded-full shadow-lg"
        aria-label={chat ? "Fechar chat de atendimento" : "Abrir chat de atendimento"}
        onClick={() => setChat(!chat)}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    </div>
  );
}
