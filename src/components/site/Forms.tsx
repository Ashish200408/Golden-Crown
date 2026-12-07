import { CheckCircle2, Mail, MessageCircle, AlertCircle } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import type { z } from "zod";
import { careerSchema, enquirySchema, positionOptions, serviceOptions, toMessage } from "@/lib/forms";
import { mailHref, waHref } from "@/data/site";
import { btnGold } from "./ui";
import { cn } from "@/lib/utils";

const input = "w-full rounded-sm border border-input bg-card px-4 py-3 text-sm text-foreground outline-hidden transition focus:border-gold focus:ring-2 focus:ring-gold/30";

function Field({ label, name, error, children, full }: { label: string; name: string; error?: string | undefined; children: ReactNode; full?: boolean }) {
  return (
    <div className={cn(full && "sm:col-span-2")}>
      <label htmlFor={name} className="mb-1.5 block text-xs font-semibold tracking-wider text-forest uppercase">{label}</label>
      {children}
      {error && <p id={`${name}-err`} className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

type Result = { kind: "sent"; wa: string; mail: string } | { kind: "blocked"; wa: string; mail: string } | null;

function useSubmit<S extends z.ZodTypeAny>(schema: S, build: (d: z.infer<S>) => { title: string; fields: Record<string, string> }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result>(null);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) { const k = String(i.path[0] ?? ""); if (!errs[k]) errs[k] = i.message; }
      setErrors(errs); setResult(null);
      return;
    }
    setErrors({});
    const { title, fields } = build(parsed.data);
    const text = toMessage(title, fields);
    const wa = waHref(text);
    const mail = mailHref(title, text);
    const win = window.open(wa, "_blank", "noopener");
    setResult({ kind: win ? "sent" : "blocked", wa, mail });
  };
  return { errors, result, onSubmit };
}

function ResultBox({ result }: { result: Result }) {
  if (!result) return null;
  return (
    <div role="status" className={cn("mt-6 rounded-sm border p-4 text-sm", result.kind === "sent" ? "border-gold/50 bg-gold/10" : "border-destructive/40 bg-destructive/5")}>
      <p className="flex items-start gap-2 font-semibold text-forest">
        {result.kind === "sent" ? <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" /> : <AlertCircle className="h-5 w-5 shrink-0 text-destructive" />}
        {result.kind === "sent"
          ? "Your details are ready in WhatsApp — press Send there to deliver them to our team."
          : "We couldn't open WhatsApp automatically. Please use one of the buttons below to send your details."}
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <a href={result.wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-rich-green underline"><MessageCircle className="h-4 w-4" />Send via WhatsApp</a>
        <a href={result.mail} className="inline-flex items-center gap-1.5 font-semibold text-rich-green underline"><Mail className="h-4 w-4" />Send via Email instead</a>
      </div>
    </div>
  );
}

export function EnquiryForm() {
  const { errors, result, onSubmit } = useSubmit(enquirySchema, (d) => ({
    title: "New Service Enquiry — GCSS Website",
    fields: { Name: d.name, Company: d.company, Phone: d.phone, Email: d.email, Service: d.service, Location: d.location, "Estimated Manpower": d.manpower, Requirements: d.details },
  }));
  const err = (k: string) => errors[k];
  const a = (k: string) => ({ id: k, name: k, "aria-invalid": !!err(k), "aria-describedby": err(k) ? `${k}-err` : undefined });
  return (
    <form noValidate onSubmit={onSubmit} className="rounded-sm border border-border bg-card p-6 shadow-elegant sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name *" name="name" error={err("name")}><input {...a("name")} className={input} autoComplete="name" /></Field>
        <Field label="Company / Organization *" name="company" error={err("company")}><input {...a("company")} className={input} autoComplete="organization" /></Field>
        <Field label="Contact Number *" name="phone" error={err("phone")}><input {...a("phone")} type="tel" className={input} autoComplete="tel" /></Field>
        <Field label="Email Address *" name="email" error={err("email")}><input {...a("email")} type="email" className={input} autoComplete="email" /></Field>
        <Field label="Service Required *" name="service" error={err("service")}>
          <select {...a("service")} className={input} defaultValue=""><option value="" disabled>Select a service</option>{serviceOptions.map((o) => <option key={o}>{o}</option>)}</select>
        </Field>
        <Field label="Location *" name="location" error={err("location")}><input {...a("location")} className={input} placeholder="City / site address" /></Field>
        <Field label="Estimated Manpower Requirement" name="manpower" error={err("manpower")} full><input {...a("manpower")} className={input} placeholder="e.g. 6 guards, 2 housekeeping staff" /></Field>
        <Field label="Additional Requirements" name="details" error={err("details")} full><textarea {...a("details")} rows={4} className={input} /></Field>
      </div>
      <button type="submit" className={cn(btnGold, "mt-7 w-full sm:w-auto")}>Request a Consultation</button>
      <p className="mt-3 text-xs text-muted-foreground">Submitting opens WhatsApp with your details filled in, so our team receives them directly. You can also send by email.</p>
      <ResultBox result={result} />
    </form>
  );
}

export function CareerForm() {
  const { errors, result, onSubmit } = useSubmit(careerSchema, (d) => ({
    title: "Job Application — GCSS Website",
    fields: { Name: d.name, Mobile: d.phone, Email: d.email, Position: d.position, Location: d.location, Experience: d.experience, Message: d.message },
  }));
  const err = (k: string) => errors[k];
  const a = (k: string) => ({ id: `c-${k}`, name: k, "aria-invalid": !!err(k) });
  return (
    <form noValidate onSubmit={onSubmit} className="rounded-sm border border-border bg-card p-6 shadow-elegant sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name *" name="c-name" error={err("name")}><input {...a("name")} className={input} autoComplete="name" /></Field>
        <Field label="Mobile Number *" name="c-phone" error={err("phone")}><input {...a("phone")} type="tel" className={input} autoComplete="tel" /></Field>
        <Field label="Email" name="c-email" error={err("email")}><input {...a("email")} type="email" className={input} autoComplete="email" /></Field>
        <Field label="Position Applying For *" name="c-position" error={err("position")}>
          <select {...a("position")} className={input} defaultValue=""><option value="" disabled>Select a position</option>{positionOptions.map((o) => <option key={o}>{o}</option>)}</select>
        </Field>
        <Field label="Location *" name="c-location" error={err("location")}><input {...a("location")} className={input} /></Field>
        <Field label="Relevant Experience *" name="c-experience" error={err("experience")}><input {...a("experience")} className={input} placeholder="e.g. 3 years in industrial security" /></Field>
        <Field label="Message" name="c-message" error={err("message")} full><textarea {...a("message")} rows={4} className={input} /></Field>
      </div>
      <button type="submit" className={cn(btnGold, "mt-7 w-full sm:w-auto")}>Apply Now</button>
      <ResultBox result={result} />
    </form>
  );
}
