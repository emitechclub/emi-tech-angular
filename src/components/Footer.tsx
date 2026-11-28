import Image from "next/image";
import { navIds, site, socials } from "@/data/site";
import type { Dict } from "@/i18n/dictionaries";
import { SponsorButton } from "./SponsorDialog";

export function Footer({ t }: { t: Dict }) {
  const f = t.footer;
  const year = new Date().getFullYear();
  const social = socials.filter((s) => s.label !== "E-mail");
  const hasContact = Boolean(site.email) || social.length > 0;

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/images/emitech-logo.png" alt="EMI Tech" width={345} height={175} className="footer-logo" />
            <p className="footer-tagline">{t.tagline}</p>
            <p className="footer-school">
              {t.school}, {site.city}
            </p>
          </div>

          <nav aria-label={f.nav}>
            <h2 className="footer-title">{f.explore}</h2>
            <ul className="footer-list">
              {navIds
                .filter((id) => id !== "contact")
                .map((id) => (
                  <li key={id}>
                    <a href={`#${id}`}>{t.nav.links[id]}</a>
                  </li>
                ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer-title">{f.contact}</h2>
            {hasContact ? (
              <ul className="footer-list">
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </li>
                )}
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="footer-note">
                {f.soonBefore}
                <a href="#rejoindre">{f.soonLink}</a>
                {f.soonAfter}
              </p>
            )}
          </div>

          <div className="footer-orgs">
            <h2 className="footer-title">{f.orgs}</h2>
            <p className="footer-note">{f.orgsText}</p>
            <SponsorButton className="btn btn-ghost footer-cta">{t.partners.button}</SponsorButton>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {site.name}. {f.rights}
          </p>
          <a href="#top">{f.top}</a>
        </div>
      </div>
    </footer>
  );
}
