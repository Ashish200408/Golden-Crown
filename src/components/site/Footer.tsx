import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { company, mailHref, navLinks, services, telHref, waHref } from "@/data/site";
import { CrownGlyph } from "./ui";

export function Footer() {
  return (
    <footer className="relative bg-forest-gradient text-ivory/75">
      <div className="h-px bg-gold-gradient" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex w-fit flex-col items-center text-center">
            <span aria-hidden="true" className="grid h-20 w-20 place-items-center rounded-sm border border-gold/50 text-gold">
              <CrownGlyph className="h-14 w-14" />
            </span>
            <span className="mt-3 font-display text-xl font-semibold text-champagne">Golden Crown</span>
            <span className="text-[0.6rem] tracking-[0.28em] text-ivory/80 uppercase">Security Services</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed">
            A professionally managed security and facility-services provider serving industrial, commercial, residential and renewable-energy sites across {company.states}.
          </p>
          <div className="mt-5 flex gap-3">
            {/* Social profiles: add real URLs before launch */}
            {[{ I: Facebook, l: "Facebook" }, { I: Instagram, l: "Instagram" }, { I: Linkedin, l: "LinkedIn" }].map(({ I, l }) => (
              <a key={l} href={waHref()} target="_blank" rel="noreferrer" aria-label={`${l} — contact us on WhatsApp until profile is live`} className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 text-champagne transition hover:bg-gold hover:text-forest">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="eyebrow">Quick Links</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {navLinks.map((l) => <li key={l.to}><Link to={l.to} className="transition hover:text-champagne">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">Services</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.map((s) => <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="transition hover:text-champagne">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {company.phones.map((p) => <li key={p}><a href={telHref(p)} className="flex items-center gap-2 hover:text-champagne"><Phone className="h-4 w-4 text-gold" />{p}</a></li>)}
            <li><a href={mailHref()} className="flex items-center gap-2 break-all hover:text-champagne"><Mail className="h-4 w-4 shrink-0 text-gold" />{company.email}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span>{company.addressLines.join(" ")}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs sm:flex-row lg:px-8">
          <p className="tracking-[0.3em] text-champagne">SAFETY • SECURITY • SERVICE EXCELLENCE</p>
          <p>© 2026 Golden Crown Security Services. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-champagne">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-champagne">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
