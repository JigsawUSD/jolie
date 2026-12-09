import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Home, LayoutGrid, Heart, MessageCircle, Menu, X, Truck, Sparkles, HeartHandshake } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import hero from "../assets/hero.jpg.asset.json";
import p1 from "../assets/p1.jpg.asset.json";
import p2 from "../assets/p2.jpg.asset.json";
import p3 from "../assets/p3.jpg.asset.json";
import p4 from "../assets/p4.jpg.asset.json";
import p5 from "../assets/p5.jpg.asset.json";
import p6 from "../assets/p6.jpg.asset.json";
import logo from "../assets/jolie-logo.png.asset.json";

const WHATS = "5519995086836";
const INSTA = "https://instagram.com/jo_lie.boutique";
const waLink = (msg: string) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;

const CATEGORIAS = ["Todos", "Sutiãs", "Bodies", "Conjuntos", "Pijamas", "Robes"] as const;
type Categoria = (typeof CATEGORIAS)[number];

const produtos: { nome: string; img: string; categoria: Exclude<Categoria, "Todos"> }[] = [
  { nome: "Sutiã de Renda", img: p1.url, categoria: "Sutiãs" },
  { nome: "Pijama de Cetim", img: p2.url, categoria: "Pijamas" },
  { nome: "Body de Renda", img: p3.url, categoria: "Bodies" },
  { nome: "Robe de Seda", img: p4.url, categoria: "Robes" },
  { nome: "Conjunto de Calcinha em Renda", img: p5.url, categoria: "Conjuntos" },
  { nome: "Camisola de Cetim com Renda", img: p6.url, categoria: "Pijamas" },
];

const categorias: { nome: Exclude<Categoria, "Todos">; img: string }[] = [
  { nome: "Sutiãs", img: p1.url },
  { nome: "Bodies", img: p3.url },
  { nome: "Conjuntos", img: p5.url },
  { nome: "Pijamas", img: p2.url },
  { nome: "Robes", img: p4.url },
];

const duvidas = [
  {
    pergunta: "Como faço um pedido?",
    resposta:
      "Escolha a peça no catálogo e chame no WhatsApp. A Jolie confirma tamanho, cor e disponibilidade com você, tudo no atendimento.",
  },
  {
    pergunta: "Vocês enviam para todo o Brasil?",
    resposta:
      "Sim, enviamos para todo o Brasil. Quem é de Leme-SP também pode combinar a retirada direto com a Jolie.",
  },
  {
    pergunta: "Como sei o tamanho certo?",
    resposta:
      "O atendimento é personalizado pelo WhatsApp: a Jolie ajuda você a escolher o modelo e o tamanho com carinho e discrição.",
  },
  {
    pergunta: "Quais são as formas de pagamento?",
    resposta:
      "Valores e formas de pagamento são combinados no atendimento pelo WhatsApp, junto com o prazo de envio.",
  },
];

/** Foto com fallback elegante: se a imagem não carregar (ex.: fora do Lovable),
 *  mostra um painel vinho/dourado com a inicial da peça — nunca o ícone de imagem quebrada. */
function PhotoOrPlaceholder({
  src,
  alt,
  label,
  className = "",
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-nude ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_50%_0%,oklch(0.47_0.07_12),oklch(0.28_0.06_10.5)_75%)] px-4 text-center">
          <span className="font-serif text-6xl italic leading-none text-gold">{label.charAt(0)}</span>
          <span className="text-gold" aria-hidden>✦</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/85">{label}</span>
        </div>
      )}
    </div>
  );
}

function CategoryStrip({ onSelect }: { onSelect: (c: Categoria) => void }) {
  return (
    <section aria-label="Comprar por categoria" className="border-b border-gold/40 bg-background px-5 py-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-rose">Comprar por categoria</p>
            <h2 className="mt-3 font-serif text-3xl leading-none text-primary md:text-4xl">Encontre a sua peça</h2>
          </div>
          <a href="#catalogo" className="hidden min-h-11 shrink-0 items-center text-[11px] uppercase tracking-[0.25em] text-primary hover:text-rose sm:inline-flex">
            Ver tudo →
          </a>
        </div>
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
          {categorias.map((c) => (
            <a
              key={c.nome}
              href="#catalogo"
              onClick={() => onSelect(c.nome)}
              className="group w-36 shrink-0 snap-start sm:w-auto"
            >
              <div className="relative">
                <PhotoOrPlaceholder src={c.img} alt={c.nome} label={c.nome} className="aspect-[3/4] transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/85 to-transparent px-3 pb-3 pt-10 text-left font-serif text-lg leading-tight text-white">
                  {c.nome}
                </span>
              </div>
              <span className="mt-3 flex min-h-11 items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-rose transition-colors group-hover:text-primary">
                Explorar <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Statement() {
  const destaques = [
    { icon: HeartHandshake, titulo: "Atendimento personalizado", texto: "A Jolie ajuda você a escolher modelo, tamanho e cor." },
    { icon: Truck, titulo: "Envio para todo o Brasil", texto: "Sua peça chega onde você estiver, com carinho." },
    { icon: Sparkles, titulo: "Peças selecionadas", texto: "Conforto, delicadeza e sofisticação em cada detalhe." },
  ];
  return (
    <section aria-label="A Jolie" className="relative overflow-hidden bg-primary px-5 py-16 text-center text-primary-foreground md:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.4em] text-gold">A Jolie</p>
        <p className="mt-6 font-serif text-4xl italic leading-tight sm:text-5xl">
          “Jolie significa bonita — e é assim que queremos que você se sinta.”
        </p>
        <span className="mx-auto mt-8 block h-px w-24 bg-gold" aria-hidden />
        <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-primary-foreground/80">
          Peças de moda íntima selecionadas em Leme-SP, com conforto, delicadeza e sofisticação — e atendimento personalizado pelo WhatsApp.
        </p>
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl gap-8 text-left sm:grid-cols-3">
        {destaques.map((d) => (
          <div key={d.titulo} className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-12 items-center justify-center rounded-full border border-gold/60 text-gold">
              <d.icon className="size-5" strokeWidth={1.5} />
            </span>
            <p className="font-serif text-xl text-white">{d.titulo}</p>
            <p className="max-w-xs text-xs leading-relaxed text-primary-foreground/70">{d.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jolie Boutique | Lingerie e moda íntima em Leme-SP" },
      { name: "description", content: "Catálogo de lingerie e moda íntima da Jolie Boutique. Atendimento personalizado pelo WhatsApp e envio para todo o Brasil." },
      { property: "og:title", content: "Jolie Boutique | Lingerie e moda íntima" },
      { property: "og:description", content: "Elegância que veste você. Leme-SP, envio para todo o Brasil." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function LogoMark({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className={`flex items-center font-serif leading-none text-gold ${className}`}>
        Jolie&nbsp;<span className="italic">Boutique</span>
      </span>
    );
  }
  return <img src={logo.url} alt="Jolie Boutique" onError={() => setFailed(true)} className={`object-contain ${className}`} />;
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif leading-none ${className}`}>
      Jolie&nbsp;<span className="italic text-gold">Boutique</span>
    </span>
  );
}

function Ornament() {
  return (
    <div className="flex items-center justify-center gap-3 text-gold" aria-hidden>
      <span className="h-px w-12 bg-gold/70" />
      <span className="text-xs">✦</span>
      <span className="h-px w-12 bg-gold/70" />
    </div>
  );
}

const navLinks = [
  ["#catalogo", "Catálogo"],
  ["#sobre", "Sobre"],
  ["#duvidas", "Dúvidas"],
  ["#instagram", "Instagram"],
  ["#contato", "Contato"],
] as const;

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/40 bg-primary/95 text-primary-foreground backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:h-16 md:px-5">
        <a href="#inicio" aria-label="Jolie Boutique, ir para o início" className="flex min-h-11 items-center rounded-lg">
          <LogoMark className="h-9 w-auto rounded-lg md:h-14" />
        </a>
        <nav className="hidden gap-8 md:flex">
          {navLinks.map(([h, l]) => (
            <a key={h} href={h} className="text-xs uppercase tracking-[0.2em] hover:text-gold">{l}</a>
          ))}
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-mr-2 text-gold hover:bg-white/10 hover:text-gold md:hidden" aria-label="Abrir menu">
              <Menu className="size-6" strokeWidth={1.5} />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-[85vw] max-w-sm flex-col border-l border-gold/50 bg-primary p-0 text-primary-foreground [&>button.absolute]:hidden">
            <div className="flex h-14 items-center justify-between border-b border-gold/30 px-4">
              <SheetTitle className="font-serif text-xl font-normal text-gold">Menu</SheetTitle>
              <SheetDescription className="sr-only">Navegação do site da Jolie Boutique</SheetDescription>
              <SheetClose asChild>
                <Button variant="outline" size="icon" className="-mr-2 border-gold/50 bg-transparent text-gold hover:bg-white/10 hover:text-gold" aria-label="Fechar menu">
                  <X className="size-5" />
                </Button>
              </SheetClose>
            </div>
            <nav className="flex flex-col px-4 py-4">
              {navLinks.map(([h, l]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="flex min-h-14 items-center border-b border-gold/20 font-serif text-3xl">{l}</a>
              ))}
            </nav>
            <div className="mt-auto p-4 pb-8">
              <Button asChild className="min-h-12 w-full rounded-none bg-gold text-xs font-medium uppercase tracking-[0.2em] text-primary hover:bg-gold-light">
                <a href={waLink("Olá, Jolie! Vim pelo site e gostaria de atendimento.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-4" /> Falar no WhatsApp
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function MobileBar() {
  const item = "flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-[0.15em]";
  return (
    <nav aria-label="Atalhos" className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/50 bg-primary pb-[env(safe-area-inset-bottom)] text-primary-foreground md:hidden">
      <div className="grid grid-cols-4">
        <a href="#inicio" className={item}><Home className="size-5 text-gold" strokeWidth={1.5} />Início</a>
        <a href="#catalogo" className={item}><LayoutGrid className="size-5 text-gold" strokeWidth={1.5} />Catálogo</a>
        <a href="#sobre" className={item}><Heart className="size-5 text-gold" strokeWidth={1.5} />Sobre</a>
        <a href={waLink("Olá, Jolie! Vim pelo site e gostaria de atendimento.")} target="_blank" rel="noreferrer" className={`${item} bg-gold font-semibold text-primary`}>
          <MessageCircle className="size-5" strokeWidth={1.75} />WhatsApp
        </a>
      </div>
    </nav>
  );
}

function FloatingWhatsApp() {
  return (
    <Button
      asChild
      size="icon"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden size-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 hover:bg-[#1eb856] md:inline-flex"
    >
      <a href={waLink("Olá, Jolie! Vim pelo site e gostaria de atendimento.")} target="_blank" rel="noreferrer">
        <MessageCircle className="size-6" />
      </a>
    </Button>
  );
}

function Hero() {
  const [heroFailed, setHeroFailed] = useState(false);
  return (
    <section id="inicio" className="relative flex min-h-svh items-end overflow-hidden pt-14">
      {!heroFailed ? (
        <img
          src={hero.url}
          alt="Lingerie de renda vinho com detalhes dourados"
          fetchPriority="high"
          onError={() => setHeroFailed(true)}
          className="absolute inset-0 size-full object-cover object-[70%_center] md:object-center"
        />
      ) : (
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,oklch(0.47_0.07_12),oklch(0.28_0.06_10.5)_65%)]">
          <span className="absolute -right-6 bottom-0 select-none font-serif text-[42vw] italic leading-none text-white/5 md:text-[22rem]">Jolie</span>
          <span className="absolute right-10 top-24 hidden text-gold/60 md:block" aria-hidden>✦</span>
          <span className="absolute left-1/2 top-40 hidden text-gold/40 md:block" aria-hidden>✦</span>
        </div>
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/45 to-primary/10" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-40 md:pb-28">
        <Badge className="rounded-full border border-gold/60 bg-primary/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.3em] text-gold-light backdrop-blur">
          Moda íntima &amp; lingerie · Leme-SP
        </Badge>
        <h1 className="mt-5 max-w-2xl text-balance font-serif text-5xl leading-[1.12] text-white sm:text-6xl md:text-7xl">
          Elegância que veste <span className="italic text-gold">você.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
          Delicadeza que veste a sua essência. Atendimento personalizado pelo WhatsApp e envio para todo o Brasil.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="min-h-12 rounded-none border border-gold bg-primary px-7 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground hover:bg-wine-mid">
            <a href={waLink("Olá, Jolie! Vim pelo site e gostaria de atendimento.")} target="_blank" rel="noreferrer">
              <MessageCircle className="size-4" /> Falar no WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="min-h-12 rounded-none border-white/70 bg-transparent px-7 text-xs font-medium uppercase tracking-[0.2em] text-white hover:bg-white/10 hover:text-white">
            <a href="#catalogo">Ver o catálogo</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Index() {
  const [categoria, setCategoria] = useState<Categoria>("Todos");
  const visiveis = categoria === "Todos" ? produtos : produtos.filter((p) => p.categoria === categoria);
  return (
    <div className="overflow-x-clip bg-background pb-16 md:pb-0">
      <Nav />
      <MobileBar />
      <FloatingWhatsApp />
      <Hero />

      <CategoryStrip onSelect={setCategoria} />

      <Statement />

      <section id="catalogo" className="scroll-mt-14 border-t border-gold/40 px-5 py-16 md:scroll-mt-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-rose">Mais vendidos · Bestsellers</p>
              <h2 className="mt-4 font-serif text-4xl leading-none text-primary sm:text-5xl md:text-6xl">Os mais <span className="italic">desejados</span></h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">Escolha a peça e consulte tamanhos, cores e disponibilidade direto no nosso WhatsApp.</p>
          </div>
          <Tabs value={categoria} onValueChange={(v) => setCategoria(v as Categoria)} className="mb-10">
            <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-none bg-nude p-1.5">
              {CATEGORIAS.map((c) => (
                <TabsTrigger
                  key={c}
                  value={c}
                  className="rounded-none px-4 py-2 text-[11px] uppercase tracking-[0.2em] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {visiveis.map((p, i) => (
              <Card
                key={p.nome}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/50 bg-card shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-lg hover:shadow-wine-mid/15"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-nude">
                  <PhotoOrPlaceholder src={p.img} alt={p.nome} label={p.nome} className="size-full transition-transform duration-700 ease-out group-hover:scale-105" />
                  {i === 0 && categoria === "Todos" && (
                    <Badge className="absolute left-4 top-4 rounded-none border border-gold bg-card px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary">
                      Destaque
                    </Badge>
                  )}
                  <span className="absolute bottom-4 right-4 font-serif text-sm italic text-white drop-shadow">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <CardHeader className="px-5 pt-5 pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="font-serif text-2xl font-normal leading-tight tracking-normal text-primary">
                      {p.nome}
                    </CardTitle>
                    <Badge variant="secondary" className="mt-1 shrink-0 rounded-full text-[10px] uppercase tracking-[0.15em]">
                      {p.categoria}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="px-5 pt-2 pb-0">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Consulte tamanhos, cores e disponibilidade com a Jolie.
                  </p>
                </CardContent>
                <CardFooter className="mt-auto flex-col items-stretch gap-3 px-5 pt-4 pb-5">
                  <Separator className="bg-gold/40" />
                  <Button asChild className="min-h-12 w-full rounded-none border border-gold bg-primary px-5 text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground hover:bg-wine-mid">
                    <a
                      href={waLink(`Olá, Jolie! Tenho interesse na peça "${p.nome}" que vi no catálogo do site. Poderia me passar mais informações?`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Consultar no WhatsApp
                      <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="scroll-mt-14 bg-nude px-5 py-16 md:scroll-mt-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-rose">Nossa história</p>
          <h2 className="mt-3 font-serif text-5xl text-primary">Sobre a Jolie</h2>
          <div className="my-6"><Ornament /></div>
          <p className="font-serif text-xl leading-relaxed text-wine-mid">
            Jolie significa “bonita” — e é assim que queremos que você se sinta. Nascida em Leme-SP, a Jolie Boutique seleciona peças de moda íntima que unem conforto, delicadeza e sofisticação.
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Nosso atendimento é personalizado pelo WhatsApp: ajudamos você a escolher modelo, tamanho e cor com carinho e discrição, e enviamos para todo o Brasil.
          </p>
          <Button asChild size="lg" className="mt-10 min-h-12 rounded-none border border-gold bg-primary px-7 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground hover:bg-wine-mid">
            <a href={waLink("Olá, Jolie! Gostaria de um atendimento personalizado.")} target="_blank" rel="noreferrer">Falar com a Jolie</a>
          </Button>
        </div>
      </section>

      <section id="duvidas" className="scroll-mt-14 px-5 py-16 md:scroll-mt-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-xs uppercase tracking-[0.35em] text-rose">Dúvidas frequentes</p>
          <h2 className="mt-3 text-center font-serif text-4xl text-primary md:text-5xl">Perguntas frequentes</h2>
          <Accordion type="single" collapsible className="mt-10 w-full">
            {duvidas.map((d) => (
              <AccordionItem key={d.pergunta} value={d.pergunta} className="border-gold/40">
                <AccordionTrigger className="py-5 text-left font-serif text-xl text-primary hover:no-underline">
                  {d.pergunta}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {d.resposta}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="instagram" className="scroll-mt-14 px-5 py-16 md:scroll-mt-16 md:py-20">
        <div className="mx-auto max-w-3xl border border-gold/60 bg-card px-6 py-10 text-center md:py-12">
          <p className="text-xs uppercase tracking-[0.35em] text-rose">Siga a Jolie</p>
          <h2 className="mt-3 break-words font-serif text-3xl text-primary sm:text-5xl">@jo_lie.boutique</h2>
          <div className="my-6"><Ornament /></div>
          <p className="text-muted-foreground">Novidades, lançamentos e inspirações todos os dias no nosso Instagram.</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <Badge variant="secondary" className="rounded-full">Novidades</Badge>
            <Badge variant="secondary" className="rounded-full">Lançamentos</Badge>
            <Badge variant="secondary" className="rounded-full">Bastidores</Badge>
          </div>
          <Button asChild size="lg" variant="outline" className="mt-8 min-h-12 rounded-none border-gold px-7 text-xs font-medium uppercase tracking-[0.2em] text-primary hover:bg-nude">
            <a href={INSTA} target="_blank" rel="noreferrer">Seguir no Instagram</a>
          </Button>
        </div>
      </section>

      <footer id="contato" className="border-t-2 border-gold bg-primary px-5 py-14 text-center text-primary-foreground">
        <Logo className="text-4xl" />
        <div className="my-6"><Ornament /></div>
        <div className="flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:gap-10">
          <a href={INSTA} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-gold">Instagram @jo_lie.boutique</a>
          <a href={waLink("Olá, Jolie!")} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-gold">WhatsApp (19) 99508-6836</a>
        </div>
        <p className="mt-8 text-xs tracking-[0.2em] text-gold-light">LEME-SP · ENVIO PARA TODO O BRASIL</p>
      </footer>
    </div>
  );
}
