import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { EditorialTitle } from "./EditorialTitle";
import resultsAsset from "@/assets/print-resultados.png.asset.json";

const PRINT_ALT = "Gerenciador de Anúncios da Meta: três anúncios UGC, 202 leads no site, custo médio de R$ 0,36 por lead e hook rate de 50,94%.";

export function ResultsSection() {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section className="editorial-results" aria-label="Resultados reais">
      <div className="results-container">
        <header className="results-heading">
          <span className="results-label">RESULTADOS REAIS</span>
          <EditorialTitle word="entregam">o que meus vídeos </EditorialTitle>
          <p className="results-subtitle">campanha de captação de leads · 3 criativos UGC · dados do Gerenciador de Anúncios</p>
        </header>

        <dl className="results-metrics">
          <div className="results-metric"><dd>202</dd><dt>leads no site</dt></div>
          <div className="results-metric"><dd>R$ 0,36</dd><dt>custo por lead</dt></div>
          <div className="results-metric"><dd>50,94%</dd><dt>hook rate</dt><p>metade das pessoas parou pra assistir</p></div>
        </dl>

        <Dialog open={open} onOpenChange={(nextOpen) => { setOpen(nextOpen); if (!nextOpen) setZoomed(false); }}>
          <figure className="results-window">
            <figcaption className="results-window-bar"><span aria-hidden="true">● ● ●</span>Gerenciador de Anúncios · Meta</figcaption>
            <div className="results-print-wrap">
              <DialogPrimitive.Trigger asChild>
                <Button variant="ghost" className="results-print-button" aria-label="Ampliar print dos resultados">
                  <img src={resultsAsset.url} alt={PRINT_ALT} width={1280} height={354} loading="lazy" />
                </Button>
              </DialogPrimitive.Trigger>
              <div className="results-annotation" aria-hidden="true">
                <span>202 leads com 3 vídeos</span>
                <svg viewBox="0 0 180 60" fill="none"><path d="M4 52C60 58 109 38 167 5M154 7l15-3-3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
          </figure>
          <p className="results-expand-hint">toque para ampliar</p>
          <DialogPortal>
            <DialogOverlay className="results-lightbox-overlay" />
            <DialogPrimitive.Content className="home-editorial results-lightbox">
              <div className="results-lightbox-bar">
                <DialogTitle className="results-lightbox-title">Gerenciador de Anúncios · Meta</DialogTitle>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="results-lightbox-control" aria-label={zoomed ? "Reduzir print" : "Aumentar print"} title={zoomed ? "Reduzir print" : "Aumentar print"} onClick={() => setZoomed(!zoomed)}>{zoomed ? <ZoomOut /> : <ZoomIn />}</Button>
                  <DialogPrimitive.Close asChild><Button variant="ghost" size="icon" className="results-lightbox-control" aria-label="Fechar print" title="Fechar print"><X /></Button></DialogPrimitive.Close>
                </div>
              </div>
              <DialogDescription className="sr-only">Print original dos resultados da campanha. Use aumentar para ler os detalhes.</DialogDescription>
              <div className={`results-lightbox-image${zoomed ? " is-zoomed" : ""}`}>
                <img src={resultsAsset.url} alt={PRINT_ALT} width={1280} height={354} />
              </div>
            </DialogPrimitive.Content>
          </DialogPortal>
        </Dialog>
      </div>
    </section>
  );
}