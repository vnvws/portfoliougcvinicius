import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Button
      type="button"
      aria-label="Voltar ao topo"
      data-cursor="link"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-[999] flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 hover:scale-110 md:right-6 md:bottom-6 md:h-12 md:w-12 md:cursor-none"
      style={{
        backgroundColor: "var(--color-ink)",
        color: "var(--color-neon)",
        border: "1px solid var(--color-neon)",
        boxShadow: "0 0 24px -6px color-mix(in oklab, var(--color-neon) 70%, transparent)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <ArrowUp size={20} strokeWidth={2.4} />
    </Button>
  );
}
