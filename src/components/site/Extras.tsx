import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { waHref } from "@/data/site";
import { btnGold, CrownGlyph } from "./ui";
import { cn } from "@/lib/utils";

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 1100); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[100] grid place-items-center bg-forest" aria-hidden="true">
          <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7 }} className="flex flex-col items-center">
            <CrownGlyph className="h-24 w-24 text-gold" />
            <div className="mt-5 h-px w-32 overflow-hidden bg-ivory/10"><motion.div initial={{ x: "-100%" }} animate={{ x: "0%" }} transition={{ duration: 1 }} className="h-full bg-gold-gradient" /></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function FloatingActions() {
  const [top, setTop] = useState(false);
  useEffect(() => {
    const on = () => setTop(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <a href={waHref("Hello GCSS, I would like to enquire about your services.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-20 z-40 grid h-14 w-14 place-items-center rounded-full bg-gold-gradient text-forest shadow-gold transition hover:scale-105 sm:bottom-6">
        <MessageCircle className="h-6 w-6" />
      </a>
      <button type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top"
        className={cn("fixed right-6 bottom-36 z-40 grid h-11 w-11 place-items-center rounded-full border border-gold/60 bg-forest/90 text-champagne transition-all sm:bottom-24", top ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0")}>
        <ArrowUp className="h-5 w-5" />
      </button>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-forest/95 p-3 backdrop-blur sm:hidden">
        <Link to="/contact" hash="enquiry" className={cn(btnGold, "w-full")}>Request a Quote</Link>
      </div>
    </>
  );
}

export function CursorGlow() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const on = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, [reduce]);
  if (!pos) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed z-[60] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60 mix-blend-screen transition-transform duration-150 ease-out"
      style={{ left: pos.x, top: pos.y }} />
  );
}
