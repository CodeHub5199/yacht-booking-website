import Link from "next/link";
import { Container } from "@/components/Container";
import { footer } from "@/content/site-content";
import { site } from "@/lib/data";

function LinkColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-[18px] font-body text-small font-bold text-white">{title}</h2>
      <ul className="flex flex-col gap-3 text-small">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-mist-300 no-underline hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const [first, ...rest] = site.brand.split(" ");
  return (
    <footer id="contact" className="bg-navy-900 pt-20 pb-10 text-mist-300">
      <Container>
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 max-tablet:grid-cols-2 max-mobile:grid-cols-1">
          <div>
            <div className="font-display text-[26px] font-bold text-white">{first}</div>
            <div className="mt-1.5 text-[11px] font-semibold tracking-[0.34em] text-gold-400 uppercase">
              {rest.join(" ")}
            </div>
            <p className="mt-[18px] max-w-[300px] text-small leading-[1.7]">{footer.blurb}</p>
          </div>
          <LinkColumn title="Explore" links={footer.explore} />
          <LinkColumn title="Help" links={footer.help} />
          <div>
            <h2 className="mb-[18px] font-body text-small font-bold text-white">Contact</h2>
            <address className="flex flex-col gap-3 text-small leading-[1.6] not-italic">
              <span>{site.address}</span>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-mist-300 no-underline hover:text-white">
                {site.phone} (WhatsApp)
              </a>
              <a href={`mailto:${site.email}`} className="text-mist-300 no-underline hover:text-white">
                {site.email}
              </a>
              <span>{site.hours}</span>
            </address>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-border-on-navy pt-6 text-caption">
          <span>
            © {footer.year} {site.brand} · GSTIN {site.gstin}
          </span>
          <span>{footer.payments}</span>
        </div>
      </Container>
    </footer>
  );
}
