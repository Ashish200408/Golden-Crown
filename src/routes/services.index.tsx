import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/img/service_security.jpg";
import { ConsultationCTA, ProcessTimeline, ServiceCard } from "@/components/site/Sections";
import { PageHero } from "@/components/site/ui";
import { services } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () => seo("Services — Security, Housekeeping & Gardening", "Security guard services in Karnataka, industrial housekeeping services in Bangalore, and gardening and maintenance services from Golden Crown Security Services.", "/services"),
  component: () => (
    <>
      <PageHero eyebrow="Our Services" title="Security, Housekeeping & Gardening — Delivered with Discipline" intro="Facility support solutions through trained manpower, disciplined operations and continuous supervision." image={img} />
      <section className="bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3 lg:px-8">{services.map((s, i) => <ServiceCard key={s.slug} s={s} index={i} />)}</div>
      </section>
      <ProcessTimeline />
      <ConsultationCTA />
    </>
  ),
});
