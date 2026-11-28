import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * Related-services strip (kept under the old name so the ~60 pages that import it need no change).
 * It used to link every page to 10 city pages, which sent most internal links to pages that cannot
 * rank yet. It now links to the pages that are already close to page 1 in Search Console.
 */
export const linkGroups = [
  {
    heading: "Platforms we build on",
    links: [
      { label: "Magento developers Brisbane", href: "/services/magento-development/" },
      { label: "Neto & Maropost agency", href: "/services/maropost-neto/" },
      { label: "BigCommerce development Brisbane", href: "/services/bigcommerce-development/" },
      { label: "WooCommerce developers Brisbane", href: "/services/woocommerce-development/" },
      { label: "WordPress developers Brisbane", href: "/services/wordpress-development/" },
      { label: "Shopify developers Brisbane", href: "/services/shopify-development/" },
    ],
  },
  {
    heading: "Services & pricing",
    links: [
      { label: "SEO packages and prices", href: "/services/seo-packages/" },
      { label: "Local SEO Brisbane", href: "/services/local-seo/" },
      { label: "Google Ads management Brisbane", href: "/services/ppc-google-ads/" },
      { label: "LinkedIn Ads agency Brisbane", href: "/services/linkedin-ads/" },
      { label: "Web design Logan", href: "/services/web-design-logan/" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "NDIS marketing agency Brisbane", href: "/industry/ndis-digital-marketing/" },
      { label: "B2B SaaS SEO agency", href: "/industry/saas-seo/" },
      { label: "SEO for accountants", href: "/industry/accountant-seo/" },
      { label: "SEO for tradies", href: "/industry/seo-for-tradies/" },
    ],
  },
  {
    heading: "Local areas",
    links: [
      { label: "SEO agency Logan", href: "/locations/logan-seo/" },
      { label: "SEO Brisbane", href: "/locations/brisbane-seo/" },
      { label: "SEO Ipswich", href: "/locations/ipswich-seo/" },
      { label: "SEO Toowoomba", href: "/locations/toowoomba-seo/" },
    ],
  },
];

interface LocationLinksStripProps {
  currentCity?: string;
  heading?: string;
  sub?: string;
  className?: string;
}

const LocationLinksStrip = ({ className = "" }: LocationLinksStripProps) => (
  <section aria-labelledby="related-strip-heading" className={`py-14 md:py-16 surface-warm relative overflow-hidden ${className}`}>
    <div className="absolute inset-0 pattern-dots opacity-30" />
    <div className="container relative z-10">
      <div className="text-center mb-8">
        <h2 id="related-strip-heading" className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-2">
          More from Next Tab Agency
        </h2>
        <p className="text-muted-foreground text-sm max-w-xl mx-auto">
          Websites, online stores, SEO and ads for businesses in Logan, Brisbane and South East Queensland.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {linkGroups.map((g) => (
          <nav key={g.heading} aria-label={g.heading}>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3">{g.heading}</p>
            <ul className="space-y-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-accent transition-colors">
                    {l.label}
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
  </section>
);

export default LocationLinksStrip;
