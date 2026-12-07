import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/img/ind_commercial.jpg";
import { PageHero } from "@/components/site/ui";
import { company } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy Policy", "How Golden Crown Security Services handles the information you share through this website.", "/privacy"),
  component: () => (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" image={img} />
      <article className="mx-auto max-w-3xl space-y-5 px-6 py-20 leading-relaxed text-foreground/80">
        <p>This website does not store the information you enter in our forms. When you submit an enquiry or job application, your details are passed to WhatsApp or your email app so you can send them directly to us.</p>
        <p>We use the details you send only to respond to your enquiry or application, and do not sell or share them with third parties except where required by law.</p>
        <p>The contact map is provided by Google Maps, which may set its own cookies. Fonts are loaded from Google Fonts.</p>
        <p>To ask about or remove information you have sent us, email <a className="text-rich-green underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
      </article>
    </>
  ),
});
