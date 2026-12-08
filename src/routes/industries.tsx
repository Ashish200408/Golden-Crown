import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/img/ind_solar.jpg";
import { ConsultationCTA, IndustriesGrid } from "@/components/site/Sections";
import { PageHero } from "@/components/site/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/industries")({
  head: () => seo("Industries We Serve — Solar, Industrial & Commercial Security", "Solar industry security services, industrial security, and facility support for commercial buildings, apartments, hospitals and hospitality across Karnataka.", "/industries"),
  component: () => (
    <>
      <PageHero eyebrow="Industries" title="Protecting the Places That Power Progress" intro="From solar parks to hospitals, our teams adapt to the unique demands of every environment." image={img} />
      <IndustriesGrid />
      <ConsultationCTA />
    </>
  ),
});
