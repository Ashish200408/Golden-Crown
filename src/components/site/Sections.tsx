import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, Award, BadgeCheck, Clock, FileCheck2, Handshake, HeartHandshake, Mail, MapPin, MessageCircle,
  Phone, RefreshCw, ShieldCheck, Swords, Target, TrendingUp, Truck, UserCheck, Users, Check,
} from "lucide-react";
import { useRef } from "react";
import heroImg from "@/assets/img/hero_guard.jpg";
import teamImg from "@/assets/img/security_team.jpg";
import trainingImg from "@/assets/img/training.jpg";
import {
  advantages, company, credentials, industries, mailHref, processSteps, services, stats, telHref, trainingTopics, values, waHref, type Service,
} from "@/data/site";
import { Counter, CrownGlyph, GoldLink, Reveal, SectionHeading, Tilt, btnGold } from "./ui";
import { EnquiryForm } from "./Forms";
import { cn } from "@/lib/utils";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest">
      <motion.img style={{ y }} src={heroImg} alt="Uniformed GCSS security professional at a modern commercial building entrance" fetchPriority="high"
        className="absolute inset-0 -z-20 h-[115%] w-full object-cover object-[30%_center]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest via-forest/70 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest/90 via-transparent to-forest/50" />
      <div className="absolute top-0 bottom-0 left-[8%] -z-10 hidden w-px bg-linear-to-b from-transparent via-gold/40 to-transparent lg:block" />
      <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-24 lg:px-8">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8, ease }} className="eyebrow flex items-center gap-3">
            <span className="h-px w-10 bg-gold-gradient" /> Operating across Karnataka &amp; Andhra Pradesh
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 1, ease }}
            className="mt-6 text-5xl leading-[1.05] font-semibold text-ivory sm:text-6xl lg:text-7xl">
            Your Safety.<br /><span className="text-gold-gradient">Our Responsibility.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.9, ease }} className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/80">
            Delivering reliable security, professional housekeeping and facility support solutions through trained manpower, disciplined operations and a commitment to excellence.
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.9 }} className="mt-5 font-display text-lg tracking-[0.12em] text-champagne italic uppercase">
            Client Satisfaction is our Goal.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.75, duration: 0.8, ease }} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <GoldLink to="/services">Explore Our Services <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></GoldLink>
            <GoldLink to="/contact" hash="enquiry" variant="outline">Request a Consultation</GoldLink>
          </motion.div>
        </div>
        <motion.dl initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8, ease }}
          className="mt-16 grid max-w-2xl grid-cols-3 divide-x divide-gold/25 border-y border-gold/25 py-6">
          {stats.slice(0, 3).map((s) => (
            <div key={s.label} className="px-3 text-center sm:px-6">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-gold-gradient sm:text-4xl"><Counter value={s.value} suffix={s.suffix} /></dd>
              <p className="mt-1 text-[0.65rem] tracking-[0.2em] text-ivory/70 uppercase sm:text-xs">{s.label.split(" ")[0] === "Manpower" ? "Manpower" : s.label.split(" ")[0] === "Client" ? "Clients" : "Operational Sites"}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

export function AboutSplit({ full }: { full?: boolean }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative">
          <div className="absolute -top-5 -left-5 h-full w-full border border-gold/70" aria-hidden="true" />
          <motion.div initial={{ clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden shadow-elegant">
            <img src={teamImg} alt="GCSS security team standing in formation at an industrial facility" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-1000 hover:scale-105" />
          </motion.div>
          <div className="absolute -right-4 -bottom-8 bg-forest px-7 py-5 shadow-elegant sm:-right-8">
            <p className="font-display text-4xl font-semibold text-gold-gradient">15+</p>
            <p className="text-xs tracking-[0.2em] text-ivory/80 uppercase">Years of leadership<br />experience</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading center={false} eyebrow="About Golden Crown" title="A Trusted Partner in Safety & Service Excellence" />
          <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
            <p>M/s. Golden Crown Security Services is a professionally managed security service provider established with the objective of delivering reliable, efficient and comprehensive security solutions to industrial, commercial, financial, residential and other establishments.</p>
            <p>Led by <strong className="text-forest">Mr. Mohan Kumar H</strong>, the organization brings over 15 years of security management experience through its leadership and operational expertise.</p>
            <p>We focus on professionalism, integrity, customer satisfaction and service solutions tailored to the unique requirements of every client.</p>
          </Reveal>
          {!full && <Reveal className="mt-9"><GoldLink to="/about" variant="forest">Read More <ArrowRight className="h-4 w-4" /></GoldLink></Reveal>}
        </div>
      </div>
      <div className="mx-auto mt-24 grid max-w-7xl grid-cols-2 gap-px overflow-hidden border border-border bg-border px-0 lg:grid-cols-4">
        {[...stats.slice(0, 3).map((s) => ({ big: <Counter value={s.value} suffix={s.suffix} />, label: s.label })), { big: <>KA &amp; AP</>, label: "Karnataka & Andhra Pradesh" }].map((h, i) => (
          <Reveal key={i} delay={i * 0.08} className="bg-background p-8 text-center">
            <p className="font-display text-4xl font-semibold text-forest">{h.big}</p>
            <p className="mt-2 text-xs tracking-[0.2em] text-muted-foreground uppercase">{h.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ServiceCard({ s, index }: { s: Service; index: number }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
      <Tilt className="group relative h-full">
        <Link to="/services/$slug" params={{ slug: s.slug }} className="relative flex h-full flex-col overflow-hidden rounded-sm bg-card shadow-elegant">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-sm border border-transparent transition duration-500 group-hover:border-gold" />
          <span aria-hidden="true" className="absolute top-0 left-0 z-10 h-0.5 w-0 bg-gold-gradient transition-all duration-700 group-hover:w-full" />
          <div className="relative overflow-hidden">
            <img src={s.image} alt={s.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-linear-to-t from-forest/90 via-forest/20 to-transparent" />
            <span className="absolute bottom-4 left-6 font-display text-5xl font-semibold text-gold-gradient">{s.num}</span>
          </div>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="text-2xl font-semibold text-forest">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            <ul className="mt-5 grid grid-cols-1 gap-1.5 text-sm text-foreground/80">
              {s.includes.slice(0, 4).map((i) => <li key={i} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-gold" />{i}</li>)}
            </ul>
            <span className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-bold tracking-[0.2em] text-rich-green uppercase">
              View Service Details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1.5" />
            </span>
          </div>
        </Link>
      </Tilt>
    </Reveal>
  );
}

export function ServicesGrid() {
  return (
    <section className="relative bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Our Services" title="Comprehensive Security & Facility Solutions" intro="Three disciplined service lines, delivered by trained personnel and supervised for consistent quality." />
        <div className="grid gap-8 md:grid-cols-3">{services.map((s, i) => <ServiceCard key={s.slug} s={s} index={i} />)}</div>
      </div>
    </section>
  );
}

export function IndustriesGrid() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Industries We Serve" title="Trusted Across Sectors" intro="With a dedicated specialization in the solar and renewable energy sector." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={(i % 3) * 0.1} className={cn(ind.featured && "sm:col-span-2 lg:row-span-2")}>
              <article className="group relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-sm p-7">
                <img src={ind.image} alt={`${ind.title} served by GCSS`} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest via-forest/60 to-forest/5 transition duration-500 group-hover:via-forest/75" />
                {ind.featured && <span className="mb-4 inline-flex w-fit items-center gap-1.5 bg-gold-gradient px-3 py-1 text-[0.65rem] font-bold tracking-[0.2em] text-forest uppercase"><Award className="h-3.5 w-3.5" />Our Specialization</span>}
                <h3 className={cn("font-semibold text-ivory", ind.featured ? "text-3xl lg:text-4xl" : "text-2xl")}>{ind.title}</h3>
                <div className="mt-3 h-px w-12 bg-gold-gradient transition-all duration-500 group-hover:w-24" />
                <p className={cn("mt-3 text-sm leading-relaxed text-ivory/80", !ind.featured && "max-h-0 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100 group-focus-within:max-h-32 group-focus-within:opacity-100 max-lg:max-h-32 max-lg:opacity-100")}>{ind.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const advIcons = [Award, UserCheck, Clock, ShieldCheck, FileCheck2, HeartHandshake, RefreshCw, Truck];
export function WhyGrid() {
  return (
    <section className="relative overflow-hidden bg-forest-gradient py-24 sm:py-32">
      <CrownGlyph className="pointer-events-none absolute -top-10 -right-20 h-96 w-96 text-gold/5" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => {
            const Icon = advIcons[i] ?? ShieldCheck;
            return (
              <Reveal key={a.title} delay={(i % 4) * 0.08}>
                <div className="group h-full rounded-sm border border-ivory/10 bg-ivory/[0.03] p-7 transition duration-500 hover:-translate-y-1 hover:border-gold/50 hover:bg-ivory/[0.06]">
                  <Icon className="h-9 w-9 text-gold transition duration-500 group-hover:scale-110" strokeWidth={1.25} />
                  <p className="mt-5 text-xs text-gold/70">0{i + 1}</p>
                  <h3 className="mt-1 text-xl font-semibold text-ivory">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">{a.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProcessTimeline() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Our Operational Process" title="From Requirement to Reliable Service" />
        <ol className="relative grid gap-10 lg:grid-cols-6 lg:gap-6">
          <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute top-6 right-[8%] left-[8%] hidden h-px origin-left bg-gold-gradient lg:block" />
          <motion.span aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute top-6 bottom-6 left-6 w-px origin-top bg-gold-gradient lg:hidden" />
          {processSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <li className="relative flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold bg-background font-display text-sm font-semibold text-forest shadow-gold">0{i + 1}</span>
                <div className="lg:mt-6">
                  <p className="text-[0.65rem] tracking-[0.25em] text-gold uppercase">Step 0{i + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold text-forest">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Training() {
  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div className="order-2 lg:order-1">
          <SectionHeading center={false} eyebrow="Training & Workforce Development" title="Professional People. Responsible Service."
            intro="Our personnel receive training and preparation aligned with client requirements and applicable procedures, covering:" />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {trainingTopics.map((t, i) => (
              <Reveal key={t} delay={i * 0.03}>
                <li className="flex items-center gap-3 border-b border-border py-2 text-sm text-foreground"><BadgeCheck className="h-4 w-4 shrink-0 text-gold" />{t}</li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="relative order-1 lg:order-2">
          <div className="absolute -right-5 -bottom-5 h-full w-full border border-gold/70" aria-hidden="true" />
          <img src={trainingImg} alt="GCSS security personnel during fire safety training" loading="lazy" className="relative aspect-[4/3] w-full object-cover shadow-elegant" />
        </Reveal>
      </div>
    </section>
  );
}

const valueIcons = [Swords, Users, Handshake, Target];
export function Values() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Our Company Values" title="The Values That Define Us" />
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = valueIcons[i] ?? Target;
            return (
              <Reveal key={v.title} delay={i * 0.1} className="h-full">
                <div className="group relative h-full overflow-hidden bg-background p-9 transition-colors duration-500 hover:bg-forest">
                  <Icon className="h-10 w-10 text-gold" strokeWidth={1.25} />
                  <h3 className="mt-6 text-2xl font-semibold text-forest transition-colors group-hover:text-champagne">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-ivory/75">{v.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section className="bg-secondary py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading eyebrow="Credentials & Compliance" title="Registered. Documented. Accountable." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c, i) => (
            <Reveal key={c} delay={(i % 4) * 0.06}>
              <div className="flex h-full items-center gap-4 rounded-sm border border-border bg-card p-5">
                <FileCheck2 className="h-7 w-7 shrink-0 text-gold" strokeWidth={1.25} />
                <p className="text-sm font-semibold text-forest">{c}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="mt-8 text-center text-sm text-muted-foreground">Relevant registrations and documents are available for verification upon request.</p></Reveal>
      </div>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-forest py-20">
      <div className="absolute inset-0 opacity-[0.07] gold-shimmer" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="text-center">
            <p className="font-display text-5xl font-semibold text-gold-gradient sm:text-6xl"><Counter value={s.value} suffix={s.suffix} /></p>
            <div className="mx-auto my-4 h-px w-10 bg-gold/50" />
            <p className="text-xs tracking-[0.25em] text-ivory/75 uppercase">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CareersTeaser() {
  return (
    <section className="relative isolate overflow-hidden py-24">
      <img src={teamImg} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-forest/90" />
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHeading light eyebrow="Careers" title="Build Your Future with Golden Crown"
          intro="We believe that our people are the foundation of our success. We welcome responsible and dedicated individuals interested in growing with our organization." />
        <GoldLink to="/careers">View Opportunities <ArrowRight className="h-4 w-4" /></GoldLink>
      </div>
    </section>
  );
}

export function EnquiryBlock() {
  return (
    <section id="enquiry" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[2fr_3fr] lg:px-8">
        <div>
          <SectionHeading center={false} eyebrow="Client Enquiry" title="Let's Build a Safer and Better Environment."
            intro="Tell us about your requirements. Our team will connect with you to understand your needs and discuss a suitable service solution." />
          <ContactList />
        </div>
        <Reveal><EnquiryForm /></Reveal>
      </div>
    </section>
  );
}

export function ConsultationCTA() {
  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
        <SectionHeading eyebrow="Get Started" title="Have a Security Requirement?" />
        <p className="mt-5 text-base leading-relaxed sm:text-lg">
          Let's discuss your requirements and find the right security solution for your organization.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <GoldLink to="/contact">REQUEST A CONSULTATION <ArrowRight className="h-4 w-4" /></GoldLink>
        </div>
      </div>
    </section>
  );
}

export function ContactList() {
  const item = "flex items-start gap-4 rounded-sm border border-border bg-card p-4 transition hover:border-gold";
  return (
    <div className="space-y-3">
      {company.phones.map((p) => (
        <a key={p} href={telHref(p)} className={item}><Phone className="mt-0.5 h-5 w-5 text-gold" /><span><span className="block text-xs text-muted-foreground uppercase">Call</span><span className="font-semibold text-forest">{p}</span></span></a>
      ))}
      <a href={waHref("Hello GCSS, I would like to enquire about your services.")} target="_blank" rel="noreferrer" className={item}><MessageCircle className="mt-0.5 h-5 w-5 text-gold" /><span><span className="block text-xs text-muted-foreground uppercase">WhatsApp</span><span className="font-semibold text-forest">Chat with our team</span></span></a>
      <a href={mailHref("Enquiry from website")} className={item}><Mail className="mt-0.5 h-5 w-5 text-gold" /><span className="min-w-0"><span className="block text-xs text-muted-foreground uppercase">Email</span><span className="block font-semibold break-all text-forest">{company.email}</span></span></a>
    </div>
  );
}

export function ContactDetails() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 text-3xl font-semibold text-forest sm:text-4xl">Golden Crown Security Services</h2>
          <p className="mt-4 text-muted-foreground">Contact Person: <strong className="text-forest">{company.contactPerson}</strong></p>
          <div className="mt-6 flex items-start gap-3 text-foreground/80"><MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" /><address className="not-italic leading-relaxed">{company.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address></div>
          <p className="mt-3 flex items-center gap-3 text-foreground/80"><TrendingUp className="h-5 w-5 text-gold" />{company.website}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={telHref(company.phones[0])} className={btnGold}><Phone className="h-4 w-4" />Call Now</a>
            <a href={waHref()} target="_blank" rel="noreferrer" className={cn(btnGold, "bg-none bg-forest text-ivory")}><MessageCircle className="h-4 w-4" />WhatsApp</a>
            <a href={mailHref()} className={cn(btnGold, "bg-none border border-forest bg-transparent text-forest shadow-none")}><Mail className="h-4 w-4" />Email</a>
          </div>
        </Reveal>
        <Reveal className="overflow-hidden rounded-sm border border-border shadow-elegant">
          <iframe title="Map showing GCSS office location in Chikkabanavara, Bengaluru" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`} className="h-96 w-full border-0" />
        </Reveal>
      </div>
    </section>
  );
}
