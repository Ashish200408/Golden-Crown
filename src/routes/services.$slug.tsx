import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { ConsultationCTA, ServiceCard } from "@/components/site/Sections";
import { PageHero, Reveal, btnGold } from "@/components/site/ui";
import { services, waHref } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const s = services.find((x) => x.slug === loaderData?.slug);
    if (!s) return { meta: [{ title: "Service not found | GCSS" }, { name: "robots", content: "noindex" }] };
    return seo(`${s.title} in Bangalore & Karnataka`, s.description, `/services/${s.slug}`);
  },
  component: ServicePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 pt-48 pb-32 text-center">
      <h1 className="text-4xl font-semibold text-forest">Service not found</h1>
      <Link to="/services" className={`${btnGold} mt-8`}>View all services</Link>
    </div>
  ),
  errorComponent: () => <div className="pt-48 pb-32 text-center">This page didn't load.</div>,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const s = services.find((x) => x.slug === slug);
  if (!s) return null;
  return (
    <>
      <PageHero eyebrow={`Service ${s.num}`} title={s.title} intro={s.description} image={s.image} />
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <img src={s.image} alt={s.alt} className="aspect-[4/3] w-full rounded-sm object-cover shadow-elegant" />
          </Reveal>
          <Reveal>
            <Link to="/services" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-rich-green uppercase"><ArrowLeft className="h-4 w-4" />All services</Link>
            <h2 className="mt-6 text-3xl font-semibold text-forest sm:text-4xl">What's included</h2>
            <div className="mt-4 mb-8 h-px w-16 bg-gold-gradient" />
            <ul className="grid gap-3 sm:grid-cols-2">
              {s.includes.map((i) => <li key={i} className="flex items-center gap-3 rounded-sm border border-border bg-card p-4 text-sm font-medium text-forest"><Check className="h-4 w-4 text-gold" />{i}</li>)}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/services/$slug" params={{ slug: s.slug }} hash="enquiry" className={btnGold}>Enquire about this service</Link>
              <a href={waHref(`Hello GCSS, I would like to enquire about ${s.title}.`)} target="_blank" rel="noreferrer" className={`${btnGold} bg-none bg-forest text-ivory`}><MessageCircle className="h-4 w-4" />WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-semibold text-forest">Other services</h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">{services.filter((x) => x.slug !== s.slug).map((x, i) => <ServiceCard key={x.slug} s={x} index={i} />)}</div>
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
