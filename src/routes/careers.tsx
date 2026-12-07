import { createFileRoute } from "@tanstack/react-router";
import { Leaf, ShieldCheck, Sparkles } from "lucide-react";
import img from "@/assets/img/training.jpg";
import { CareerForm } from "@/components/site/Forms";
import { PageHero, Reveal, SectionHeading } from "@/components/site/ui";
import { seo } from "@/lib/seo";

const roles = [
  { Icon: ShieldCheck, title: "Security Personnel", text: "Guards and supervisors for industrial, commercial, residential and solar sites." },
  { Icon: Sparkles, title: "Housekeeping Staff", text: "Cleaning and facility-care roles in offices, industries and institutions." },
  { Icon: Leaf, title: "Gardening Staff", text: "Garden, lawn and landscape maintenance roles at client properties." },
];

export const Route = createFileRoute("/careers")({
  head: () => seo("Careers — Security Guard & Housekeeping Jobs in Bangalore", "Join Golden Crown Security Services. Apply for security personnel, housekeeping and gardening positions in Karnataka and Andhra Pradesh.", "/careers"),
  component: () => (
    <>
      <PageHero eyebrow="Careers" title="Build Your Future with Golden Crown" intro="We believe that our people are the foundation of our success. We welcome responsible and dedicated individuals interested in growing with our organization." image={img} />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading eyebrow="Open Position Categories" title="Where You Can Grow With Us" />
          <div className="grid gap-6 md:grid-cols-3">
            {roles.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="h-full rounded-sm border border-border bg-card p-8 transition hover:-translate-y-1 hover:border-gold hover:shadow-elegant">
                  <Icon className="h-10 w-10 text-gold" strokeWidth={1.25} />
                  <h3 className="mt-5 text-2xl font-semibold text-forest">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="apply" className="bg-secondary py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="Application Form" title="Apply Now" intro="Share your details and our team will contact you about suitable openings." />
          <Reveal><CareerForm /></Reveal>
        </div>
      </section>
    </>
  ),
});
