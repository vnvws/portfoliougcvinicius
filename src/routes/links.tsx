import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import viniciusAvatarAsset from "@/assets/vinicius-araujo-criador-de-conteudo-ugc.jpg.asset.json";
import shareImageAsset from "@/assets/vinicius-araujo-ugc-creator-compartilhamento.jpg.asset.json";

const PAGE_TITLE = "Links | Vinícius Araújo, UGC Creator Masculino";
const PAGE_DESCRIPTION =
  "Portfólio, valores e contato do UGC Creator masculino Vinícius Araújo (São Paulo).";
const CANONICAL_URL = "https://viniciusdearaujo.com.br/links";
const SHARE_IMAGE_URL = `https://viniciusdearaujo.com.br${shareImageAsset.url}`;

const WHATSAPP_URL =
  "https://api.whatsapp.com/message/RRN5XSTCXBCBK1?autoload=1&app_absent=0";
const EMAIL = "comercial.viniciusugc@gmail.com";
const EMAIL_HREF = `mailto:${EMAIL}?subject=Proposta%20UGC`;
const TIKTOK_URL = "https://www.tiktok.com/@viniviews_";
const INSTAGRAM_URL = "https://www.instagram.com/_oviniciusaraujo/";

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL_URL },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: CANONICAL_URL },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Caveat:wght@400;500&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: LinksPage,
});

function RowInner({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: ReactNode;
  subtitle: string;
}) {
  return (
    <>
      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-links-ink font-links-mono text-[11px] font-medium">
        {number}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-links-display text-[16px] font-bold lowercase leading-[1.15]">
          {title}
        </span>
        <span className="mt-1 block break-words font-links-body text-[11px] font-normal leading-[1.5] text-links-muted">
          {subtitle}
        </span>
      </span>
      <ArrowUpRight aria-hidden="true" className="shrink-0" />
    </>
  );
}

function LinksPage() {
  return (
    <div className="links-editorial min-h-dvh w-full bg-links-background font-links-body text-links-ink antialiased selection:bg-links-lime selection:text-links-ink">
      <main className="mx-auto flex w-full max-w-[440px] flex-col px-4 pt-10 pb-8">
        <section aria-label="Vinícius Araújo">
          <p className="text-center font-links-mono text-[10px] font-medium uppercase leading-relaxed text-links-muted">
            UGC CREATOR MASCULINO · SÃO PAULO
          </p>

          <div className="relative mx-auto mt-5 w-[132px]">
            <div className="h-[132px] w-[132px] overflow-hidden rounded-full border-[3px] border-links-ink shadow-[0_0_0_4px_var(--color-links-lime)]">
              <img
                src={viniciusAvatarAsset.url}
                alt="Vinícius Araújo, criador de conteúdo UGC"
                width={132}
                height={132}
                fetchPriority="high"
                className="h-full w-full rounded-full object-cover"
                style={{ objectPosition: "50% 35%" }}
              />
            </div>
            <span className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-links-ink px-2.5 py-1 font-links-mono text-[9px] text-links-paper">
              ● gravando
            </span>
          </div>

          <h1 className="mt-6 font-links-display text-[20px] font-extrabold leading-tight">
            Vinícius Araújo
          </h1>
          <p className="sr-only">UGC Creator masculino em São Paulo</p>
        </section>

        <div className="relative mt-5 border-t border-links-border pt-5 pb-5">
          <p className="font-links-hand text-[24px] leading-tight">escolhe por onde começar</p>
          <svg aria-hidden="true" className="absolute right-5 top-4 h-12 w-12 text-links-ink" viewBox="0 0 48 48" fill="none">
            <path d="M5 6C30 1 40 17 29 39M22 31L29 40L39 33" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <nav aria-label="Contato e portfólio" className="flex flex-col gap-3">
          <Button asChild variant="ghost" className="links-action links-action-featured w-full">
            <Link to="/">
              <RowInner number="01" title="PORTFÓLIO E VALORES" subtitle="Vídeos por nicho, pacotes e processo" />
            </Link>
          </Button>
          <Button asChild variant="ghost" className="links-action w-full">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <RowInner
                number="02"
                title={
                  <>
                    falar comigo no <span className="normal-case">WhatsApp</span>
                  </>
                }
                subtitle="Resposta em até 24h úteis"
              />
            </a>
          </Button>
          <Button asChild variant="ghost" className="links-action w-full">
            <a href={EMAIL_HREF}>
              <RowInner number="03" title="Enviar briefing por e-mail" subtitle={EMAIL} />
            </a>
          </Button>
          <Button asChild variant="ghost" className="links-action w-full">
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
              <RowInner number="04" title="TikTok" subtitle="@viniviews_" />
            </a>
          </Button>
        </nav>

        <footer className="mt-6 border-t border-links-border pt-5 font-links-mono text-[10px] leading-relaxed text-links-muted">
          © Vinícius Araújo ·{" "}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-links-ink hover:underline">
            @_oviniciusaraujo
          </a>
        </footer>
      </main>
    </div>
  );
}
