import { SectionHeading } from "./ui";

const photos = [
  {
    src: "/images/14%20Security%20Photo..jpeg",
    width: 1280,
    height: 960,
    alt: "Security personnel standing together in formation at an open site",
    caption: "One team, united by a commitment to watchful service.",
  },
  {
    src: "/images/14%20Security%20Photo.jpeg",
    width: 1280,
    height: 960,
    alt: "Three uniformed security officers at a solar installation",
    caption: "A steady presence where renewable energy works.",
  },
  {
    src: "/images/image001.jpg",
    width: 900,
    height: 1600,
    alt: "Two security officers standing at an open outdoor site",
    caption: "Prepared, professional and ready for every post.",
  },
  {
    src: "/images/image002.jpg",
    width: 1600,
    height: 900,
    alt: "Security team positioned at a wide outdoor facility",
    caption: "Professional coverage across wide-open sites.",
  },
  {
    src: "/images/image003.jpg",
    width: 1600,
    height: 900,
    alt: "Uniformed security officers assembled outdoors",
    caption: "Reliable teamwork in every assignment.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-10%20at%2012.45.54%20PM%20%282%29.jpeg",
    width: 1280,
    height: 960,
    alt: "Security personnel gathered in formation at an outdoor site",
    caption: "Together, bringing focus to every shift.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-10%20at%2012.45.54%20PM%20%283%29.jpeg",
    width: 1280,
    height: 960,
    alt: "Security officers standing with a site representative",
    caption: "Working in step with the people on site.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-10%20at%2012.45.54%20PM%20%285%29.jpeg",
    width: 1280,
    height: 960,
    alt: "A group of uniformed security professionals outdoors",
    caption: "A coordinated team, prepared to serve.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-10%20at%2012.45.54%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Security staff assembled at a remote outdoor location",
    caption: "A professional presence across every location.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-11%20at%2012.42.13%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Three security officers on patrol beside a solar site",
    caption: "Vigilance around important site infrastructure.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-11%20at%2012.42.24%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Security officers standing at an open facility perimeter",
    caption: "Steady coverage for active facilities.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-11%20at%2012.42.35%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Uniformed officers at a solar installation",
    caption: "On site, attentive and ready.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-11%20at%2012.42.37%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Security personnel keeping watch at an outdoor site",
    caption: "Dependable people, present through every shift.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-04%20at%203.20.48%20PM.jpeg",
    width: 960,
    height: 1280,
    alt: "Security team inside a covered facility",
    caption: "Professional standards, indoors and out.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-04%20at%203.20.49%20PM%20%281%29.jpeg",
    width: 1280,
    height: 960,
    alt: "A group of security officers assembled inside a facility",
    caption: "People-first service starts with a prepared team.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-04%20at%203.20.49%20PM.jpeg",
    width: 960,
    height: 1280,
    alt: "Uniformed security professionals standing inside a covered site",
    caption: "Focused and ready at the post.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-04%20at%203.20.50%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Security team gathered inside a worksite building",
    caption: "A confident team at work.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-04%20at%203.20.54%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Security personnel assembled outside a facility",
    caption: "Ready to support the work happening on site.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-04%20at%203.20.55%20PM%20%281%29.jpeg",
    width: 1280,
    height: 960,
    alt: "A team of officers standing together outdoors",
    caption: "Strong teams make dependable service possible.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-04%20at%203.20.55%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Uniformed security staff gathered at an outdoor site",
    caption: "Everyday dedication, shared across the team.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-10%20at%2012.45.54%20PM%20%281%29.jpeg",
    width: 1280,
    height: 960,
    alt: "A team of security officers standing together at an outdoor site",
    caption: "A united team ready for every post.",
  },
  {
    src: "/images/WhatsApp%20Image%202026-05-11%20at%2012.42.30%20PM.jpeg",
    width: 1280,
    height: 960,
    alt: "Security personnel assembled at an open facility",
    caption: "Steady presence across active sites.",
  },
] as const;

export function InAction() {
  return (
    <section id="in-action" className="scroll-mt-24 bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="In Action"
          title="People Who Make Safety Possible"
          intro="A closer look at the teams bringing attentive, professional service to every site."
        />
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {photos.map((photo) => (
            <article
              key={photo.src}
              className="group mb-5 break-inside-avoid overflow-hidden rounded-sm border border-border bg-card shadow-sm transition duration-500 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-elegant"
            >
              <div className="overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <p className="border-t border-border px-4 py-3 text-sm leading-relaxed text-foreground/80">
                {photo.caption}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
