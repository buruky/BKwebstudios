import { content } from "./content.js";
import { WorkList, Footer, Section, useReveal } from "./sections/Sections.jsx";
import PillButton from "./components/PillButton.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import BackToTop from "./components/BackToTop.jsx";
import photo from "../assets/workpage/banner.webp";
import s from "./sections/Sections.module.css";
import a from "./AFH.module.css";

// The /adult-family-homes/ page: banner, why, what's included, AFH work, the package, FAQ, booking. Nav and footer
// links go back to the home page's sections; the logo goes home.
const page = { ...content, nav: content.nav.map((n) => ({ ...n, href: `../${n.href}` })) };
const afhWork = content.work.filter((w) => w.type === "Adult family home");

export default function AFH() {
  const { afh, pricing, primary } = content;
  const sheetRef = useReveal();
  return (
    <main id="top">
      <a className="skip-link" href="#work">Skip to content</a>
      <div ref={sheetRef} className={`${s.sheet} ${s.page}`}>
        <header className={s.banner}>
          <img src={photo} alt="" fetchPriority="high" />
          <div>
            <h1 className={`${s.bannerTitle} ${a.bannerTitle}`}>{afh.title}</h1>
            <p className={s.bannerNote}>{afh.note}</p>
            <PillButton className={`${s.cta} ${a.bannerCta}`} href={primary.href} note={afh.bookNote}>{primary.label}</PillButton>
          </div>
        </header>

        <div className={s.chapter}>
          <Section id="work" title={afh.work.title} note={afh.work.note}>
            <WorkList work={afhWork} details />
          </Section>

          <Section id="why" title={afh.why.title} note={afh.why.note}>
            <ol className={a.why}>
              {afh.why.points.map((p, i) => (
                <li key={p.name} className={s.r} style={{ "--i": i }}>
                  <h3 className={a.whyName}>{p.name}</h3>
                  <p className={s.line}>{p.line}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="included" title={afh.features.title} note={afh.features.note}>
            <ul className={a.features}>
              {afh.features.items.map((f, i) => (
                <li key={f.name} className={`${s.extra} ${a.feature} ${s.r}`} style={{ "--i": Math.min(i, 5) }}>
                  <h3 className={s.tierName}>{f.name}</h3>
                  <p className={s.line}>{f.line}</p>
                </li>
              ))}
            </ul>
          </Section>

        </div>

        <div className={`${s.chapter} ${s.sand}`}>
          <Section id="pricing" title={afh.pricing.title} note={afh.pricing.note}>
            <div className={s.pricing}>
              {afh.pricing.tiers.map((t, i) => (
                <div key={t.name} className={`${s.tier} ${i === 1 ? s.featured : ""} ${s.r}`} style={{ "--i": i }}>
                  <h3 className={s.tierName}>{t.name}</h3>
                  <p className={s.price}>{t.price}</p>
                  <ul className={s.items}>
                    {t.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <PillButton className={`${s.cta} ${s.small}`} href={primary.href} note={`${afh.bookNote}: ${t.name} (${t.price})`}>{primary.label}</PillButton>
                </div>
              ))}
              <div className={`${s.tier} ${s.r}`} style={{ "--i": 2 }}>
                <h3 className={s.tierName}>{afh.pricing.addons.name}</h3>
                <p className={`${s.line} ${a.addonNote}`}>{afh.pricing.addons.note}</p>
                <ul className={a.addons}>
                  {afh.pricing.addons.items.map((x) => (
                    <li key={x.name}><span>{x.name}</span><span className={a.addonPrice}>{x.price}</span></li>
                  ))}
                </ul>
                <PillButton className={`${s.cta} ${s.small}`} href={primary.href} note={`${afh.bookNote}: add-ons`}>Get a quote</PillButton>
              </div>
              <div className={`${s.extra} ${s.wide} ${s.r}`} style={{ "--i": 3 }}>
                <h3 className={s.tierName}>{afh.pricing.care.name}</h3>
                <p className={s.extraPrice}>{pricing.care.price}</p>
                <p className={s.line}>{afh.pricing.care.line}</p>
              </div>
              <ul className={`${s.terms} ${s.r}`} style={{ "--i": 4 }}>
                {pricing.terms.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </Section>
        </div>

        <div className={`${s.chapter} ${s.night}`}>
          <Section id="faq" title={afh.faq.title}>
            <div className={s.faq}>
              {afh.faq.items.map((f, i) => (
                <details key={f.q} className={`${s.qa} ${s.r}`} style={{ "--i": Math.min(i, 4) }}>
                  <summary>{f.q}</summary>
                  <p className={s.line}>{f.a}</p>
                </details>
              ))}
            </div>
          </Section>

          <section id="contact" className={s.section} aria-labelledby="contact-title">
            <div className={s.finale}>
              <h2 id="contact-title" className={`${s.closing} ${s.r}`}>{content.contact.closing}</h2>
              <div className={`${s.reach} ${s.r}`} style={{ "--i": 1 }}>
                <p className={s.reachLine}>{content.sectionNotes.contact}</p>
                <a href={`tel:+1${content.contact.phone.replace(/\D/g, "")}`}>{content.contact.phone}</a>
                <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
                <a href={content.contact.messenger.href} target="_blank" rel="noopener">{content.contact.messenger.label}</a>
              </div>
            </div>
          </section>
        </div>

        <Footer content={page} home="../" afhHref="./" />
      </div>
      <SiteHeader content={page} always home="../" afhHref="./" current />
      <BackToTop />
    </main>
  );
}
