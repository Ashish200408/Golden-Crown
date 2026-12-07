import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/img/ind_industrial.jpg";
import { PageHero } from "@/components/site/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms and Conditions", "Terms of use for the Golden Crown Security Services website.", "/terms"),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Terms and Conditions" image={img} />
      <article className="mx-auto max-w-3xl space-y-5 px-6 py-20 leading-relaxed text-foreground/80">
        <p>The content on this website is provided for general information about the services of Golden Crown Security Services.</p>
        <p>Service scope, manpower, pricing and terms are agreed separately in writing with each client and are not created by use of this website.</p>
        <p>Images on this website are illustrative. The GCSS name and crown logo are the property of Golden Crown Security Services and may not be reused without permission.</p>
      </article>
    </>
  ),
});
