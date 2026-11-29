import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Video } from "lucide-react";
import type { ReactNode } from "react";
import viniciusPhotoAsset from "@/assets/vinicius-photo.jpg.asset.json";
import { cn } from "@/lib/utils";

const PAGE_TITLE = "Vinícius Araújo | UGC Creator Masculino";
const PAGE_DESCRIPTION =
  "Vinícius Araújo, UGC Creator masculino em São Paulo. Rotina, viagens e vídeos que convertem. +200 marcas atendidas. Portfólio, valores e contato.";
const CANONICAL_URL = "https://portfolio.viniciusdearaujo.com.br/links";

const WHATSAPP_URL =
  "https://api.whatsapp.com/message/RRN5XSTCXBCBK1?autoload=1&app_absent=0";
const EMAIL = "comercial.viniciusugc@gmail.com";
const EMAIL_HREF = `mailto:${EMAIL}?subject=Proposta%20UGC`;
const TIKTOK_URL = "https://www.tiktok.com/@viniviews_";
const INSTAGRAM_URL = "https://www.instagram.com/_oviniciusaraujo/";

const BRANDS = [
  "Canva",
  "Tinder",
  "Sam's Club",
  "BIC",
  "Jack Link's",
  "Wine",
  "Open English",
  "Omie",
  "Rainha",
];

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL_URL },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
  }),
  component: LinksPage,
});

type Variant = "lime" | "forest" | "outline";

const ROW_BASE =
  "group flex w-full items-center gap-3 rounded-[14px] px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-14px_rgba(37,37,37,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bio-lime";

const ROW_VARIANT: Record<Variant, string> = {
  lime: "bg-bio-lime text-bio-ink",
  forest: "bg-bio-forest text-bio-paper",
  outline: "bg-bio-paper text-bio-ink border border-bio-ink/10 hover:border-bio-forest/30",
};

const ROW_ICON: Record<Variant, string> = {
  lime: "bg-bio-ink/10 text-bio-ink",
  forest: "bg-bio-paper/15 text-bio-paper",
  outline: "bg-bio-forest/10 text-bio-forest",
};

const ROW_SUBTITLE: Record<Variant, string> = {
  lime: "text-bio-ink/65",
  forest: "text-bio-paper/70",
  outline: "text-bio-ink/55",
};

function RowInner({
  variant,
  icon,
  title,
  subtitle,
}: {
  variant: Variant;
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
          ROW_ICON[variant],
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[14px] font-extrabold leading-tight tracking-[-0.01em]">
          {title}
        </span>
        <span
          className={cn(
            "mt-0.5 block font-grotesk text-[11.5px] leading-snug",
            ROW_SUBTITLE[variant],
          )}
        >
          {subtitle}
        </span>
      </span>
      <ArrowRight
        size={17}
        className="shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </>
  );
}

function LinksPage() {
  return (
    <div className="min-h-dvh w-full bg-bio-cream font-display text-bio-ink antialiased selection:bg-bio-lime selection:text-bio-ink">
      <main className="mx-auto flex w-full max-w-[440px] flex-col px-4 pt-10 pb-8">
        {/* Identidade */}
        <section className="flex flex-col items-center text-center">
          <img
            src={viniciusPhotoAsset.url}
            alt="Vinícius Araújo"
            width={112}
            height={112}
            fetchPriority="high"
            className="h-[112px] w-[112px] rounded-full border-[3px] border-bio-lime object-cover"
          />

          <p className="mt-5 font-grotesk text-[10.5px] font-medium uppercase tracking-[0.22em] text-bio-forest">
            UGC CREATOR MASCULINO · SÃO PAULO
          </p>

          <h1 className="mt-3 font-display text-[34px] font-black uppercase leading-[0.92] tracking-[-0.03em]">
            <span className="block text-bio-ink">Vinícius</span>
            <span className="block text-bio-forest">Araújo</span>
          </h1>

          <p className="mt-4 max-w-[320px] font-grotesk text-[14px] leading-relaxed text-bio-ink/60">
            Rotina, viagens e vídeos que convertem.
            <br />
            <strong className="font-bold text-bio-ink/80">+200 marcas</strong>{" "}
            atendidas como UGC Creator.
          </p>
        </section>

        {/* Ações */}
        <div className="mt-8 flex flex-col gap-3">
          <Link to="/" className={cn(ROW_BASE, ROW_VARIANT.lime)}>
            <RowInner
              variant="lime"
              icon={<Video size={17} strokeWidth={2.2} />}
              title="PORTFÓLIO E VALORES"
              subtitle="Vídeos por nicho, pacotes e processo"
            />
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ROW_BASE, ROW_VARIANT.forest)}
          >
            <RowInner
              variant="forest"
              icon={<WhatsAppIcon size={16} />}
              title="Pedir orçamento no WhatsApp"
              subtitle="Resposta em até 24h úteis"
            />
          </a>

          <a href={EMAIL_HREF} className={cn(ROW_BASE, ROW_VARIANT.outline)}>
            <RowInner
              variant="outline"
              icon={<Mail size={16} strokeWidth={2.2} />}
              title="Enviar briefing por e-mail"
              subtitle={EMAIL}
            />
          </a>

          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(ROW_BASE, ROW_VARIANT.outline)}
          >
            <RowInner
              variant="outline"
              icon={<TikTokIcon size={15} />}
              title="TikTok"
              subtitle="@viniviews_"
            />
          </a>
        </div>

        {/* Marcas */}
        <section className="mt-12">
          <p className="text-center font-grotesk text-[10px] font-medium uppercase tracking-[0.22em] text-bio-ink/40">
            ALGUMAS MARCAS ATENDIDAS
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 text-center font-display text-[15px] font-extrabold leading-[1.4] tracking-[-0.01em] text-bio-forest">
            {BRANDS.map((brand, index) => (
              <span key={brand} className="flex items-center whitespace-nowrap">
                {brand}
                {index < BRANDS.length - 1 && (
                  <span className="mx-1.5 font-normal text-bio-ink/25">·</span>
                )}
              </span>
            ))}
          </div>
        </section>

        {/* Rodapé */}
        <footer className="mt-12 text-center font-grotesk text-[11.5px] text-bio-ink/40">
          © Vinícius Araújo ·{" "}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 transition-colors hover:text-bio-forest hover:underline"
          >
            @_oviniciusaraujo
          </a>
        </footer>
      </main>
    </div>
  );
}

function WhatsAppIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function TikTokIcon({ size = 15, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.22.65-.24 1.37-.25 2.06.24 1.64 1.54 3.1 3.18 3.35.95.17 1.94.12 2.85-.2 1.2-.42 2.18-1.36 2.65-2.53.22-.55.33-1.14.34-1.73.09-2.78.03-5.56.04-8.34 1.25.83 2.7 1.25 4.15 1.28V6.1c-1.4-.04-2.77-.43-3.98-1.14-.4-.24-.78-.51-1.15-.79-.01-.01-.03 0-.04 0V.02z" />
    </svg>
  );
}
