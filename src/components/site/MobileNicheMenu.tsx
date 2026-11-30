import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const WHATSAPP = "https://api.whatsapp.com/message/RRN5XSTCXBCBK1?autoload=1&app_absent=0";

export function MobileNicheMenu({ items, onSelect }: { items: { id: string; title: string }[]; onSelect: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`editorial-mobile-header${scrolled ? " is-scrolled" : ""}`}>
        <span className="editorial-mobile-brand">vinícius araújo</span>
        <button type="button" className="editorial-menu-btn" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={20} strokeWidth={2} />
        </button>
      </header>
      {mounted &&
        createPortal(
          <div className={`editorial-drawer-root${open ? " is-open" : ""}`} aria-hidden={!open}>
            <div className="editorial-drawer-overlay" onClick={() => setOpen(false)} />
            <aside className="editorial-drawer" role="dialog" aria-modal="true" aria-label="Menu de nichos">
              <div className="editorial-drawer-top">
                <span className="editorial-drawer-kicker">Nichos</span>
                <button type="button" className="editorial-menu-btn" aria-label="Fechar menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                  <X size={20} strokeWidth={2} />
                </button>
              </div>
              <ul className="editorial-drawer-list">
                {items.map((n) => (
                  <li key={n.id}>
                    <button type="button" tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); setTimeout(() => onSelect(n.id), 260); }}>
                      <span>{n.title.toLowerCase()}</span>
                      <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
              <a className="editorial-drawer-cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>pedir orçamento</a>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
