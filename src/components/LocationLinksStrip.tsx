import { Link, useLocation } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";

/**
 * Bottom-of-page link block. Kept under the old name so the ~60 pages that import it need no change.
 * - Pages under /locations/: the city block ("Serving Businesses Across Australia") plus a link to SEO packages.
 * - Pages under /services/ and /industry/: a "Related services" block of 6 links chosen for that page,
 *   pointing at the pages that are already close to page 1 in Search Console.
 */

const cities = [
  { city: "Brisbane", href: "/locations/brisbane-seo/", state: "QLD" },
  { city: "Logan", href: "/locations/logan-seo/", state: "QLD" },
  { city: "Ipswich", href: "/locations/ipswich-seo/", state: "QLD" },
  { city: "Gold Coast", href: "/locations/gold-coast-seo/", state: "QLD" },
  { city: "Sunshine Coast", href: "/locations/sunshine-coast-seo/", state: "QLD" },
  { city: "Toowoomba", href: "/locations/toowoomba-seo/", state: "QLD" },
  { city: "Sydney", href: "/locations/sydney-seo/", state: "NSW" },
  { city: "Melbourne", href: "/locations/melbourne-seo/", state: "VIC" },
  { city: "Perth", href: "/locations/perth-seo/", state: "WA" },
  { city: "Adelaide", href: "/locations/adelaide-seo/", state: "SA" },
  { city: "Canberra", href: "/locations/canberra-seo/", state: "ACT" },
  { city: "Hobart", href: "/locations/hobart-seo/", state: "TAS" },
];

type L = { label: string; href: string };
const P: Record<string, L> = {
  magento: { label: "Magento developer Brisbane", href: "/services/magento-development/" },
  wooSeo: { label: "WooCommerce SEO", href: "/services/woocommerce-seo/" },
  packages: { label: "SEO packages and prices", href: "/services/seo-packages/" },
  neto: { label: "Neto / Maropost agency", href: "/services/maropost-neto/" },
  linkedin: { label: "LinkedIn Ads agency Brisbane", href: "/services/linkedin-ads/" },
  ndis: { label: "NDIS marketing agency Brisbane", href: "/industry/ndis-digital-marketing/" },
  saas: { label: "B2B SaaS SEO agency", href: "/industry/saas-seo/" },
  accountant: { label: "SEO for accountants", href: "/industry/accountant-seo/" },
  mortgage: { label: "SEO for mortgage brokers", href: "/industry/mortgage-broker-seo/" },
  bigcommerce: { label: "BigCommerce development Brisbane", href: "/services/bigcommerce-development/" },
  woo: { label: "WooCommerce developer Brisbane", href: "/services/woocommerce-development/" },
  shopify: { label: "Shopify developer Brisbane", href: "/services/shopify-development/" },
  wordpress: { label: "WordPress developer Brisbane", href: "/services/wordpress-development/" },
  wpSeo: { label: "WordPress SEO Brisbane", href: "/services/wordpress-seo/" },
  localSeo: { label: "Local SEO Brisbane", href: "/services/local-seo/" },
  logan: { label: "SEO agency Logan", href: "/locations/logan-seo/" },
};

export const platformLinks: L[] = [P.magento, P.woo, P.bigcommerce, P.neto, P.shopify, P.wordpress];

const PLATFORM_PAGES = /^\/services\/(magento-development|maropost-neto|bigcommerce-development|woocommerce-development|shopify-development|wordpress-development|wix-development|squarespace-development|web-development|web-design-logan|ecommerce-seo|shopify-seo|woocommerce-seo|wordpress-seo|google-shopping|speed-optimization|mobile-apps)/;
const ADS_PAGES = /^\/services\/(ppc-google-ads|facebook-ads|social-media-ads|linkedin-ads|email-marketing|conversion-rate-optimisation)/;
const MIGRATION_PAGES = /^\/services\/(magento-development|maropost-neto|bigcommerce-development|woocommerce-development|shopify-development)/;

function pick(path: string): { links: L[]; kind: "platform" | "ads" | "industry" | "seo" } {
  let pool: L[]; let kind: "platform" | "ads" | "industry" | "seo";
  if (PLATFORM_PAGES.test(path)) { kind = "platform"; pool = [P.magento, P.wooSeo, P.neto, P.packages, P.bigcommerce, P.woo, P.wpSeo, P.shopify]; }
  else if (ADS_PAGES.test(path)) { kind = "ads"; pool = [P.linkedin, P.saas, P.packages, P.ndis, P.neto, P.accountant, P.magento]; }
  else if (path.startsWith("/industry/")) { kind = "industry"; pool = [P.ndis, P.saas, P.accountant, P.packages, P.linkedin, P.magento, P.wooSeo]; }
  else { kind = "seo"; pool = [P.wooSeo, P.ndis, P.saas, P.accountant, P.magento, P.linkedin, P.neto]; }
  // Page-specific links asked for in the plan
  if (/^\/services\/(seo-packages|local-seo)/.test(path)) pool = [P.accountant, P.mortgage, P.ndis, P.saas, P.wooSeo, P.magento, P.linkedin];
  const here = path.replace(/\/?$/, "/");
  return { links: pool.filter((l) => l.href !== here).slice(0, 6), kind };
}

interface LocationLinksStripProps {
  currentCity?: string;
  heading?: string;
  sub?: string;
  className?: string;
}

const LocationLinksStrip = ({ currentCity, className = "" }: LocationLinksStripProps) => {
  const { pathname } = useLocation();
  const here = pathname.replace(/\/?$/, "/");

  if (pathname.startsWith("/locations/")) {
    return (
      <section aria-labelledby="location-strip-heading" className={`py-14 md:py-16 surface-warm relative overflow-hidden ${className}`}>
        <div className="absolute inset-0 pattern-dots opacity-30" />
        <div className="container relative z-10">
          <div className="text-center mb-8">
            <h2 id="location-strip-heading" className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-2">Serving Businesses Across Australia</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Based in Eagleby, Logan. <Link to="/services/seo-packages/" className="text-accent font-semibold underline underline-offset-4">See SEO packages and prices</Link>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
            {cities.map(({ city, href, state }) => {
              const active = href === here || currentCity?.toLowerCase() === city.toLowerCase();
              return active ? (
                <span key={city} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-bold border border-accent">
                  <MapPin className="w-3.5 h-3.5" />{city}<span className="text-accent-foreground/60 text-[10px] font-medium">{state}</span>
                </span>
              ) : (
                <Link key={city} to={href} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/60 text-sm font-semibold text-foreground/70 hover:text-accent hover:border-accent/40 transition-all duration-200">
                  <MapPin className="w-3.5 h-3.5 text-accent" />{city}<span className="text-muted-foreground text-[10px] font-medium">{state}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  const { links, kind } = pick(pathname);
  const others = platformLinks.filter((l) => l.href !== here);
  return (
    <section aria-labelledby="related-strip-heading" className={`py-14 md:py-16 surface-warm relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 pattern-dots opacity-30" />
      <div className="container relative z-10 max-w-4xl">
        <h2 id="related-strip-heading" className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-3 text-center">Related services</h2>
        {MIGRATION_PAGES.test(pathname) && (
          <p className="text-muted-foreground text-sm text-center max-w-2xl mx-auto mb-6">
            <strong className="text-foreground">Moving platforms?</strong> We also build and migrate stores on{" "}
            {others.map((l, i) => (
              <span key={l.href}>
                <Link to={l.href} className="text-accent font-semibold underline underline-offset-4">{l.label.replace(/ (developer|development) Brisbane| agency/, "")}</Link>
                {i < others.length - 2 ? ", " : i === others.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        )}
        {kind === "seo" && here !== "/services/seo-packages/" && (
          <p className="text-muted-foreground text-sm text-center mb-6">
            <Link to="/services/seo-packages/" className="text-accent font-semibold underline underline-offset-4">See SEO packages and prices</Link>
          </p>
        )}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className="group flex items-center justify-between gap-2 px-5 py-3 rounded-xl border border-border bg-card text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors">
                {l.label}
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default LocationLinksStrip;
