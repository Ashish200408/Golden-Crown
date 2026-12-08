import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/site";
import { btnGold } from "./ui";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled || open ? "bg-forest/95 shadow-elegant backdrop-blur-md" : "bg-transparent")}>
      <div className={cn("absolute inset-x-0 bottom-0 h-px bg-gold-gradient transition-opacity duration-500", scrolled ? "opacity-60" : "opacity-0")} />
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8" aria-label="Main">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-sm border border-gold/50 bg-forest text-gold">
            <img
              src="/images/golden-crown-logo.png"
              alt=""
              className="absolute -top-[9%] left-1/2 h-auto w-[155%] max-w-none -translate-x-1/2"
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-semibold text-gold-gradient sm:text-lg">Golden Crown</span>
            <span className="block truncate text-[0.6rem] tracking-[0.28em] text-ivory/80 uppercase">Security Services</span>
          </span>
        </Link>
        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...("hash" in l ? { hash: l.hash } : {})}
                activeOptions={{ exact: l.to === "/", includeHash: l.to === "/" }}
                className="relative px-3 py-2 text-[0.8rem] font-medium text-ivory/80 transition-colors hover:text-champagne data-[status=active]:text-champagne after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100 data-[status=active]:after:scale-x-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-3">
          <Link to="/contact" hash="enquiry" className={cn(btnGold, "hidden px-5 py-3 sm:inline-flex")}>Request a Quote</Link>
          <button type="button" className="p-2 text-champagne xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-gold/20 xl:hidden">
            <ul className="space-y-1 px-5 py-5">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} {...("hash" in l ? { hash: l.hash } : {})} activeOptions={{ exact: l.to === "/", includeHash: l.to === "/" }} onClick={() => setOpen(false)} className="block border-b border-ivory/10 py-3 font-display text-lg text-ivory/90 data-[status=active]:text-champagne">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Link to="/contact" hash="enquiry" onClick={() => setOpen(false)} className={cn(btnGold, "w-full")}>Request a Quote</Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
