import { createFileRoute } from "@tanstack/react-router";
import { AboutSplit, Credentials, CareersTeaser, ConsultationCTA, Hero, IndustriesGrid, ProcessTimeline, ServicesGrid, StatsBand, Training, Values, WhyGrid } from "@/components/site/Sections";
import { InAction } from "@/components/site/InAction";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("Security Services in Bangalore & Karnataka", "Golden Crown Security Services provides trained security guards, industrial housekeeping and gardening services in Bangalore, Karnataka and Andhra Pradesh — including solar industry security.", "/"),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <AboutSplit />
      <ServicesGrid />
      <InAction />
      <IndustriesGrid />
      <WhyGrid />
      <ProcessTimeline />
      <Training />
      <StatsBand />
      <Values />
      <Credentials />
      <CareersTeaser />
      <ConsultationCTA />
    </>
  );
}
