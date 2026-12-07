import { createFileRoute } from "@tanstack/react-router";
import teamImg from "@/assets/img/security_team.jpg";
import { AboutSplit, Credentials, StatsBand, Training, Values } from "@/components/site/Sections";
import { PageHero } from "@/components/site/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", "Learn about Golden Crown Security Services, a professionally managed security agency in Bangalore led by Mr. Mohan Kumar H with over 15 years of security management experience.", "/about"),
  component: () => (
    <>
      <PageHero eyebrow="About Us" title="A Trusted Partner in Safety & Service Excellence" intro="Professionally managed. Disciplined in operation. Focused on the satisfaction of every client." image={teamImg} />
      <AboutSplit full />
      <StatsBand />
      <Values />
      <Training />
      <Credentials />
    </>
  ),
});
