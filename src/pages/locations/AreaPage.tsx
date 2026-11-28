import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowLeft, ArrowRight, MapPin, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroBg from "@/assets/hero-bg.jpg";
import SEO from "@/components/SEO";
import LiveTeardownForm from "@/components/LiveTeardownForm";
import LocationLinksStrip from "@/components/LocationLinksStrip";

/** Data-driven local page (SEO Ipswich, SEO Toowoomba, Web Design Logan). One region per page, real local detail. */

type Area = {
  path: string;
  seoTitle: string;
  description: string;
  h1: string;
  badge: string;
  lead: string;
  intro: string[];
  suburbsHeading: string;
  suburbs: { name: string; text: string }[];
  includedHeading: string;
  included: string[];
  pricing: { name: string; price: string; note: string }[];
  pricingNote: string;
  links: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
  serviceName: string;
  areaServed: string;
  crumb: { parent: string; parentUrl: string; name: string };
};

const seoPricing = [
  { name: "Basic", price: "$750 / month", note: "One suburb, one main service" },
  { name: "Standard", price: "$1,200 / month", note: "Several suburbs or services" },
  { name: "Premium", price: "$1,700 / month", note: "Competitive markets, Google Ads included" },
];

export const areas: Record<string, Area> = {
  ipswich: {
    path: "/locations/ipswich-seo",
    seoTitle: "SEO Ipswich | Local SEO for Ipswich & Springfield",
    description: "SEO for Ipswich, Springfield, Ripley and Redbank Plains businesses. Google Maps rankings, suburb pages and reviews. Packages from $750 a month. Based in nearby Eagleby.",
    h1: "SEO Ipswich",
    badge: "Ipswich, Springfield & Ripley",
    lead: "Local SEO for Ipswich businesses that want more calls from Google Maps and search.",
    intro: [
      "Ipswich is one of the fastest-growing cities in Queensland. New estates in Ripley Valley, Springfield Lakes and Redbank Plains bring thousands of new households every year, and almost all of them find their plumber, dentist, mechanic and childcare centre on Google.",
      "Most of those searches end in the Google Map Pack, the three businesses shown on the map. Google chooses them by distance, relevance and reviews. A business in Booval or Brassall does not have to beat Brisbane agencies' clients; it has to beat the other businesses near it. That is a winnable contest with the right Google Business Profile, a page for each service and suburb, and a steady flow of reviews.",
      "We work from Eagleby in Logan, about 40 minutes from Ipswich along the Logan Motorway, so we can meet on site when it helps.",
    ],
    suburbsHeading: "Ipswich areas we work in",
    suburbs: [
      { name: "Ipswich CBD, Booval & Brassall", text: "The established centre: medical, legal and trade businesses competing for 'near me' searches around Brisbane Street, Booval Fair and Brassall." },
      { name: "Springfield & Springfield Lakes", text: "A planned city with its own hospital, university campus and Orion shopping centre. Searches here often say 'Springfield', not 'Ipswich', so pages need to name it." },
      { name: "Ripley & Ripley Valley", text: "New estates where few local businesses have websites yet. Being the first trade or clinic with a proper Ripley page is an easy win." },
      { name: "Redbank Plains, Goodna & Collingwood Park", text: "Dense family suburbs along the Ipswich Motorway, strong for trades, childcare, takeaway and automotive." },
      { name: "Yamanto, Amberley & Rosewood", text: "The western side, including RAAF Base Amberley families and rural-residential properties that search by town name." },
    ],
    includedHeading: "What Ipswich SEO includes",
    included: [
      "Google Business Profile set up properly: categories, services, photos, weekly posts",
      "Keyword research for Ipswich, Springfield and Ripley searches",
      "A page for each service and each area you actually work in",
      "Australian directory listings with one consistent name, address and phone",
      "A simple system so happy customers leave Google reviews",
      "Technical fixes: speed, mobile, indexing",
      "Call and form tracking so you can see what Google brings in",
      "A plain-English report each month",
    ],
    pricing: seoPricing,
    pricingNote: "6-month minimum, then month-to-month. Prices exclude GST.",
    links: [
      { label: "SEO packages and prices", href: "/services/seo-packages/" },
      { label: "Local SEO Brisbane", href: "/services/local-seo/" },
      { label: "SEO agency Logan", href: "/locations/logan-seo/" },
      { label: "NDIS marketing agency Brisbane", href: "/industry/ndis-digital-marketing/" },
      { label: "SEO for tradies", href: "/industry/seo-for-tradies/" },
    ],
    faqs: [
      { q: "Are you based in Ipswich?", a: "No. We are based in Eagleby in the City of Logan, about 40 minutes from Ipswich. We work with Ipswich businesses by phone, video and on-site visits when needed." },
      { q: "How much does SEO cost in Ipswich?", a: "Our SEO packages are $750, $1,200 or $1,700 a month with a 6-month minimum. Most single-location Ipswich businesses start on the $750 package." },
      { q: "How long until I see results?", a: "Google Maps movement usually shows in 2 to 4 months. Competition in Ipswich is lower than central Brisbane, so local businesses often move faster." },
      { q: "Should my page say Ipswich or Springfield?", a: "Both, on separate pages if you serve both. People in Springfield Lakes search for Springfield, and Google treats them as different places." },
    ],
    serviceName: "SEO Services Ipswich",
    areaServed: "City of Ipswich, Queensland",
    crumb: { parent: "Locations", parentUrl: "https://nexttabagency.com/locations/brisbane-seo/", name: "SEO Ipswich" },
  },
  toowoomba: {
    path: "/locations/toowoomba-seo",
    seoTitle: "SEO Toowoomba | Local SEO for Darling Downs Businesses",
    description: "SEO for Toowoomba and Darling Downs businesses: Google Maps rankings, service and suburb pages, reviews. Packages from $750 a month. Queensland-based, we work by phone and video.",
    h1: "SEO Toowoomba",
    badge: "Toowoomba & the Darling Downs",
    lead: "Local SEO for Toowoomba businesses, from a Queensland team that picks up the phone.",
    intro: [
      "Toowoomba is Queensland's largest inland city and the service centre for the Darling Downs. Farmers, tradies and families from Highfields to Pittsworth come to Toowoomba businesses, and they find them on Google first.",
      "Because Toowoomba serves a wide region, searches are spread across town names: 'electrician Highfields', 'dentist Toowoomba', 'mechanic Westbrook'. A website with one generic page misses most of them. Local SEO here means a strong Google Business Profile, a page for each service, and pages for the towns you really travel to.",
      "We are based in Eagleby, between Brisbane and the Gold Coast, about two hours from Toowoomba. We work with Toowoomba clients by phone and video, and SEO work does not need us on site.",
    ],
    suburbsHeading: "Toowoomba areas we cover",
    suburbs: [
      { name: "Toowoomba City, Newtown & Harristown", text: "The centre and inner west: professional services, health and retail competing for the main 'Toowoomba' searches." },
      { name: "Rangeville, Middle Ridge & Kearneys Spring", text: "Established residential suburbs on the range side, strong for trades, dental, physio and home services." },
      { name: "Highfields & Crows Nest", text: "A fast-growing satellite town to the north. Residents search 'Highfields', and few businesses have a page for it." },
      { name: "Glenvale, Wilsonton & Westbrook", text: "The growing western side, close to the industrial estates and Toowoomba Wellcamp Airport." },
      { name: "Darling Downs towns", text: "Oakey, Pittsworth, Clifton and Dalby: rural customers who search by town and travel to Toowoomba for services." },
    ],
    includedHeading: "What Toowoomba SEO includes",
    included: [
      "Google Business Profile optimisation and weekly posts",
      "Keyword research for Toowoomba and Darling Downs town searches",
      "Service pages and area pages for the towns you serve",
      "Australian directory listings with consistent details",
      "A review system for Google reviews",
      "Technical fixes: speed, mobile, indexing",
      "Call and form tracking",
      "A plain-English report each month, plus a call when you want one",
    ],
    pricing: seoPricing,
    pricingNote: "6-month minimum, then month-to-month. Prices exclude GST.",
    links: [
      { label: "SEO packages and prices", href: "/services/seo-packages/" },
      { label: "Local SEO Brisbane", href: "/services/local-seo/" },
      { label: "SEO Ipswich", href: "/locations/ipswich-seo/" },
      { label: "SEO Brisbane", href: "/locations/brisbane-seo/" },
      { label: "SEO for tradies", href: "/industry/seo-for-tradies/" },
    ],
    faqs: [
      { q: "Are you in Toowoomba?", a: "No. We are in Eagleby, about two hours east. We work with Toowoomba businesses remotely by phone and video, which is how most SEO is delivered anyway." },
      { q: "How much does SEO cost in Toowoomba?", a: "$750, $1,200 or $1,700 a month depending on how many services and towns you need to rank for, with a 6-month minimum." },
      { q: "Can you help me rank in towns outside Toowoomba?", a: "Yes, for towns you genuinely serve. We build a page for each one and collect reviews that mention the town, which is what Google looks for." },
      { q: "Do you also build websites?", a: "Yes. Small-business websites start from $500 plus $49 a month hosting." },
    ],
    serviceName: "SEO Services Toowoomba",
    areaServed: "Toowoomba and Darling Downs, Queensland",
    crumb: { parent: "Locations", parentUrl: "https://nexttabagency.com/locations/brisbane-seo/", name: "SEO Toowoomba" },
  },
  webDesignLogan: {
    path: "/services/web-design-logan",
    seoTitle: "Web Design Logan | Websites from $500 | Beenleigh & Springwood",
    description: "Website design for Logan businesses from $500. Fast, mobile-first sites with click-to-call and quote forms, built in Eagleby for Beenleigh, Springwood and Browns Plains.",
    h1: "Web Design Logan",
    badge: "Built in Eagleby, City of Logan",
    lead: "Small-business websites from $500, designed and built by a Logan local.",
    intro: [
      "Plenty of Logan businesses have five-star reviews on Google Maps and no website, or a one-page site from years ago. When someone compares two or three listings, the one with a clear, fast website usually gets the call.",
      "We build simple websites that do one job: turn a Google search into a phone call or a quote request. Your phone number stays on screen, your reviews sit at the top, each service has its own section, and the form asks only what you need to call back.",
      "We are in Eagleby, so we can meet you in Beenleigh, Springwood or Logan Central, take photos of your work, and have the site live in about a week.",
    ],
    suburbsHeading: "What a $500 website includes",
    suburbs: [
      { name: "Up to 5 pages", text: "Home, services, about, gallery or reviews, and contact. More pages can be added later." },
      { name: "Built for phones first", text: "Most local searches happen on a phone. Click-to-call button, sticky call bar, large text, fast loading." },
      { name: "Set up for Google", text: "Page titles, descriptions and local business details so Google understands what you do and where." },
      { name: "Quote or enquiry form", text: "Sent straight to your email, with only the fields you need." },
      { name: "Hosting and care, $49 a month", text: "Hosting, security updates, backups and small text changes." },
    ],
    includedHeading: "See the kind of site we build",
    included: [
      "Tradie example: Riverbend Plumbing (concept site), a click-to-call layout with quote-by-text form",
      "NDIS provider example: BrightPath Support (concept site), accessible and plain English",
      "Gym example: Ironbark Fitness (concept site), built around a free-trial sign-up",
      "Real client: Markhor Auto Care, Rocklea, website plus Google Business Profile",
    ],
    pricing: [
      { name: "Small-business website", price: "$500", note: "Up to 5 pages, live in about a week" },
      { name: "Hosting & care", price: "$49 / month", note: "Hosting, updates, backups, small changes" },
      { name: "Online store or custom build", price: "Quoted", note: "Shopify, WooCommerce, BigCommerce, Magento" },
    ],
    pricingNote: "Prices exclude GST. Domain name not included (about $35 a year).",
    links: [
      { label: "Riverbend Plumbing concept site", href: "/demos/riverbend-plumbing/" },
      { label: "BrightPath Support concept site", href: "/demos/brightpath-support/" },
      { label: "Our portfolio", href: "/portfolio/" },
      { label: "SEO agency Logan", href: "/locations/logan-seo/" },
      { label: "WordPress developers Brisbane", href: "/services/wordpress-development/" },
      { label: "SEO packages and prices", href: "/services/seo-packages/" },
    ],
    faqs: [
      { q: "How much does a website cost in Logan?", a: "Our small-business websites start at $500 for up to 5 pages, plus $49 a month for hosting and care. Online stores and custom builds are quoted." },
      { q: "How long does it take?", a: "About a week for a 5-page site once we have your logo, photos and service list." },
      { q: "Do I own the website?", a: "Yes. The domain and content are yours. If you leave, we hand over the files." },
      { q: "Will the website rank on Google?", a: "It is built so Google can read it properly, which is the starting point. Ranking in a competitive suburb also needs Google Business Profile work and reviews, which is what our SEO packages cover." },
      { q: "Which Logan suburbs do you work in?", a: "All of them: Beenleigh, Eagleby, Springwood, Shailer Park, Loganholme, Browns Plains, Logan Central, Jimboomba and Yarrabilba." },
    ],
    serviceName: "Web Design Logan",
    areaServed: "City of Logan, Queensland",
    crumb: { parent: "Services", parentUrl: "https://nexttabagency.com/services/", name: "Web Design Logan" },
  },
};

const AreaPage = ({ id }: { id: keyof typeof areas }) => {
  const a = areas[id];
  return (
    <Layout>
      <SEO
        title={a.seoTitle}
        description={a.description}
        canonical={a.path}
        faqs={a.faqs}
        breadcrumbs={[
          { name: "Home", url: "https://nexttabagency.com/" },
          { name: a.crumb.parent, url: a.crumb.parentUrl },
          { name: a.crumb.name, url: `https://nexttabagency.com${a.path}/` },
        ]}
        serviceSchema={{ name: a.serviceName, description: a.description, areaServed: a.areaServed }}
      />

      <section aria-labelledby="hero-heading" className="relative min-h-[55vh] flex items-start overflow-hidden pt-16">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-transparent" />
        <div className="container relative z-10 py-28 md:py-40 pt-40">
          <Link to="/" className="inline-flex items-center text-sm font-semibold text-accent mb-8 hover:text-accent/80 transition-colors"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Home</Link>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold uppercase tracking-widest mb-6"><MapPin className="w-3 h-3" /> {a.badge}</span>
            <h1 id="hero-heading" className="font-heading font-bold text-4xl md:text-5xl leading-[1.1] text-primary-foreground mb-6">{a.h1}</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/80 font-medium leading-snug">{a.lead}</p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Button variant="accent" size="lg" asChild><Link to="/contact/">Get a quote</Link></Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10" asChild><a href="tel:+61470400743"><Phone className="w-4 h-4 mr-2" />0470 400 743</a></Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="py-16 md:py-24">
        <div className="container max-w-3xl space-y-4">
          {a.intro.map((p) => <p key={p.slice(0, 30)} className="text-muted-foreground leading-relaxed text-lg">{p}</p>)}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container max-w-5xl">
          <SectionHeading eyebrow="Local detail" title={a.suburbsHeading} />
          <div className="grid sm:grid-cols-2 gap-5">
            {a.suburbs.map((s) => (
              <div key={s.name} className="p-6 rounded-2xl border border-border bg-card">
                <h3 className="font-heading font-bold text-foreground mb-2">{s.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container max-w-5xl">
          <SectionHeading eyebrow="What you get" title={a.includedHeading} />
          <ul className="grid sm:grid-cols-2 gap-4">
            {a.included.map((f) => (
              <li key={f} className="flex items-start gap-3 p-5 rounded-xl border border-border bg-card">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-sm text-foreground leading-relaxed">{f}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24 surface-warm">
        <div className="container max-w-5xl">
          <SectionHeading eyebrow="Pricing" title="Real prices, published" />
          <div className="grid md:grid-cols-3 gap-5">
            {a.pricing.map((p) => (
              <div key={p.name} className="p-6 rounded-2xl border border-border bg-card text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">{p.name}</p>
                <p className="font-heading font-black text-3xl text-foreground">{p.price}</p>
                <p className="text-sm text-muted-foreground mt-2">{p.note}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">{a.pricingNote}</p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            {a.links.map((l) => (
              <Link key={l.href} to={l.href} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors">
                {l.label} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="FAQs" title="Common questions" />
          <div className="space-y-4">
            {a.faqs.map((f) => (
              <div key={f.q} className="card-premium rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-foreground mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24"><div className="container"><LiveTeardownForm /></div></section>
      <LocationLinksStrip />
    </Layout>
  );
};

export default AreaPage;
