import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/img/ind_commercial.jpg";
import { ContactDetails, EnquiryBlock } from "@/components/site/Sections";
import { PageHero } from "@/components/site/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us — Security Agency in Bangalore", "Contact Golden Crown Security Services in Chikkabanavara, Bengaluru. Call +91 8970528899 or request a consultation for security, housekeeping and gardening services.", "/contact"),
  component: () => (
    <>
      <PageHero eyebrow="Contact" title="Let's Talk About Your Requirements" intro="Call, WhatsApp or send us your enquiry — our team will get back to you promptly." image={img} />
      <ContactDetails />
      <div className="bg-secondary"><EnquiryBlock /></div>
    </>
  ),
});
