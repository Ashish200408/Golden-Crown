// Primary contact details — provisional; edit here before launch (single source for the whole site).
export const company = {
  name: "Golden Crown Security Services",
  short: "GCSS",
  tagline: "Client Satisfaction is our Goal",
  contactPerson: "Mohan Kumar H",
  phones: ["+91 8970528899", "+91 9731909123"],
  whatsapp: "918970528899",
  email: "gcssservices17@gmail.com",
  website: "www.gcsservices.com",
  siteUrl: "https://www.gcsservices.com",
  addressLines: [
    "No. 80/81, Shop No. 2, 3rd Cross,",
    "K.M. Sonappa Layout,",
    "Kereguddanahalli, Chikkabanavara Post,",
    "Bengaluru – 560090, Karnataka, India.",
  ],
  mapQuery: "Chikkabanavara, Bengaluru 560090, Karnataka",
  states: "Karnataka & Andhra Pradesh",
} as const;

export const telHref = (p: string) => `tel:${p.replace(/\s/g, "")}`;
export const waHref = (text?: string) =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mailHref = (subject?: string, body?: string) => {
  const q = new URLSearchParams();
  if (subject) q.set("subject", subject);
  if (body) q.set("body", body);
  const qs = q.toString().replace(/\+/g, "%20");
  return `mailto:${company.email}${qs ? `?${qs}` : ""}`;
};

export const stats = [
  { value: 150, suffix: "+", label: "Manpower Mobilization" },
  { value: 200, suffix: "+", label: "Client Portfolio" },
  { value: 10, suffix: "+", label: "Operational Sites" },
  { value: 2, suffix: "", label: "States of Operation" },
];

export type Service = {
  slug: "security-guard-services" | "housekeeping-services" | "gardening-services";
  num: string;
  title: string;
  short: string;
  description: string;
  includes: string[];
  image: string;
  alt: string;
};

import imgSecurity from "@/assets/img/service_security.jpg";
import imgHousekeeping from "@/assets/img/service_housekeeping.jpg";
import imgGardening from "@/assets/img/service_gardening.jpg";
import imgSolar from "@/assets/img/ind_solar.jpg";
import imgIndustrial from "@/assets/img/ind_industrial.jpg";
import imgCommercial from "@/assets/img/ind_commercial.jpg";
import imgResidential from "@/assets/img/ind_residential.jpg";
import imgHospital from "@/assets/img/ind_hospital.jpg";
import imgHospitality from "@/assets/img/ind_hospitality.jpg";

export const services: Service[] = [
  {
    slug: "security-guard-services",
    num: "01",
    title: "Security Guard Services",
    short: "Security",
    description:
      "Our uniformed security personnel ensure safety, discipline and peace of mind through vigilance, responsibility and professional conduct.",
    includes: [
      "Access control",
      "Visitor and vehicle management",
      "Security patrols",
      "CCTV monitoring",
      "Property protection",
      "Incident reporting",
      "Emergency coordination",
      "Industrial and residential security",
    ],
    image: imgSecurity,
    alt: "Uniformed security officer managing access at a corporate campus entrance",
  },
  {
    slug: "housekeeping-services",
    num: "02",
    title: "Housekeeping Services",
    short: "Housekeeping",
    description:
      "Our housekeeping teams maintain clean, hygienic and well-organized environments through systematic cleaning practices and professional facility care.",
    includes: [
      "Office cleaning",
      "Industrial housekeeping",
      "Washroom maintenance",
      "Pantry and cafeteria cleaning",
      "Waste management",
      "Floor maintenance",
      "Deep cleaning",
      "Common-area maintenance",
    ],
    image: imgHousekeeping,
    alt: "Housekeeping professional maintaining a modern corporate lobby",
  },
  {
    slug: "gardening-services",
    num: "03",
    title: "Gardening Services",
    short: "Gardening",
    description:
      "We provide gardening and maintenance services designed to create clean, attractive and well-maintained outdoor environments.",
    includes: [
      "Garden maintenance",
      "Lawn care",
      "Plant maintenance",
      "Landscape upkeep",
      "Outdoor area maintenance",
    ],
    image: imgGardening,
    alt: "Gardener maintaining landscaped lawns of a corporate property",
  },
];

export const industries = [
  { title: "Solar & Renewable Energy", featured: true, image: imgSolar,
    text: "A specialization of GCSS — vigilant perimeter security, patrolling and asset protection for solar parks and renewable energy installations." },
  { title: "Industrial Establishments", image: imgIndustrial,
    text: "Disciplined gate control, material movement checks and housekeeping for factories and plants." },
  { title: "Commercial Buildings", image: imgCommercial,
    text: "Front-desk security, visitor management and facility care for offices and business parks." },
  { title: "Residential Apartments", image: imgResidential,
    text: "Courteous, alert personnel keeping gated communities safe, clean and well maintained." },
  { title: "Hospitals", image: imgHospital,
    text: "Calm crowd management, access control and hygienic housekeeping for healthcare facilities." },
  { title: "Hospitality & Leisure", image: imgHospitality,
    text: "Discreet, guest-friendly security and upkeep for hotels, resorts and leisure venues." },
];

export const advantages = [
  { title: "Experienced Leadership", text: "More than 15 years of security management experience under company leadership." },
  { title: "Trained Workforce", text: "Personnel undergo screening, training and on-the-job preparation." },
  { title: "24/7 Operational Support", text: "Continuous operational support and supervision." },
  { title: "Professional Discipline", text: "Emphasis on punctuality, uniform standards and responsible conduct." },
  { title: "Statutory Compliance", text: "Focus on applicable employment and regulatory compliance." },
  { title: "Client-Focused Approach", text: "Customized solutions based on client requirements." },
  { title: "Continuous Improvement", text: "Regular supervision, feedback and service development." },
  { title: "Reliable Service Delivery", text: "Adequate manpower planning and operational coordination." },
];

export const processSteps = [
  { title: "Understanding Requirements", text: "Understand the client's premises, operational requirements and expectations." },
  { title: "Site Assessment", text: "Evaluate the location and identify service requirements." },
  { title: "Workforce Planning", text: "Plan the required manpower and deployment structure." },
  { title: "Training & Preparation", text: "Prepare personnel according to client requirements and applicable procedures." },
  { title: "Service Deployment", text: "Begin service delivery with clear responsibilities and coordination." },
  { title: "Continuous Supervision", text: "Monitor service quality and maintain communication with the client." },
];

export const trainingTopics = [
  "Access control", "Patrolling techniques", "Fire safety awareness", "First aid",
  "Emergency response", "Customer service", "Industrial safety", "CCTV monitoring",
  "Incident reporting", "Communication skills", "Security SOPs", "Disaster management",
];

export const values = [
  { title: "We Compete", text: "We hold ourselves to a high standard, striving to deliver service that stands out in quality and reliability." },
  { title: "We Collaborate", text: "We work alongside our clients' teams, aligning our people and processes with their operations." },
  { title: "We Co-operate", text: "We coordinate openly with every stakeholder so responsibilities are clear and issues are resolved quickly." },
  { title: "Client Satisfaction", text: "Every deployment is measured by one outcome — a client who feels safe, supported and well served." },
];

export const credentials = [
  "ISO 9001:2015 Certificate",
  "GST Registration",
  "EPF Registration",
  "ESIC Registration",
  "Professional Tax Registration",
  "Karnataka Shop Establishment Registration",
  "Udyam Registration",
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/why-choose-us", label: "Why Choose Us" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;
