import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/img/hero_guard.jpg";
import { Credentials, EnquiryBlock, ProcessTimeline, StatsBand, WhyGrid } from "@/components/site/Sections";
import { PageHero } from "@/components/site/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/why-choose-us")({
  head: () => seo("Why Choose Us", "Experienced leadership, a trained workforce, 24/7 operational support and statutory compliance — why clients choose Golden Crown Security Services.", "/why-choose-us"),
  component: () => (
    <>
      <PageHero eyebrow="Why Choose Us" title="Built on Trust. Driven by Responsibility." image={img} />
      <WhyGrid />
      <ProcessTimeline />
      <StatsBand />
      <Credentials />
      <EnquiryBlock />
    </>
  ),
});
