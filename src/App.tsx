import { useState } from 'react'
import { ArrowRight, Plus } from '@phosphor-icons/react'
import { detectLang, dicts, storeLang, type Lang } from './i18n'
import { CookieBanner, LangToggle, LegalDialog, Reveal, SiteForm, useDirLang } from './lib/ui'

const SLUG = 'tempus-watches'
const BRAND = 'TEMPUS'
const VARIANT = 'a'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const [menu, setMenu] = useState(false)
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null)
  const [open, setOpen] = useState<number>(0)
  useDirLang(lang)
  const t = dicts[lang]

  const toggleLang = () => {
    const next: Lang = lang === 'en' ? 'ar' : 'en'
    setLang(next)
    storeLang(next)
  }

  const anchors = ['#collection', '#craft', '#enquire']

  return (
    <div className={`s7 s7-${VARIANT}`}>
      <a className="skip" href="#top">
        {t.nav.skip}
      </a>

      <header className="s7-nav">
        <div className="wrap s7-nav-inner">
          <nav className="s7-links" aria-label={BRAND}>
            {t.nav.links.map((label, index) => (
              <a key={label} href={anchors[index]}>
                {label}
              </a>
            ))}
          </nav>
          <a className="s7-brand" href="#top">
            {BRAND}
          </a>
          <div className="s7-actions">
            <LangToggle lang={lang} label={t.nav.lang} onToggle={toggleLang} />
            <a className="s7-nav-cta" href="#enquire">
              {t.nav.cta}
            </a>
            <button
              type="button"
              className="s7-burger"
              aria-label={menu ? t.nav.close : t.nav.menu}
              onClick={() => setMenu(!menu)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        {menu ? (
          <div className="s7-mobile">
            {t.nav.links.map((label, index) => (
              <a key={label} href={anchors[index]} onClick={() => setMenu(false)}>
                {label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="s7-hero">
          <img className="s7-hero-img" src="/photos/hero.jpg" alt={t.hero.photoAlt} />
          <div className="s7-hero-veil" aria-hidden="true" />
          <div className="wrap s7-hero-inner">
            <p className="s7-kicker">{t.hero.eyebrow}</p>
            <h1 className="s7-title">{t.hero.title}</h1>
            <p className="s7-sub">{t.hero.subtitle}</p>
            <div className="s7-specstrip">
              {t.hero.specs.map((spec) => (
                <div key={spec.label}>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>
            <a className="s7-hero-cta" href="#collection">
              {t.hero.cta} <ArrowRight size={13} weight="bold" />
            </a>
          </div>
        </section>

        <section className="s7-rail">
          <div className="wrap s7-rail-head">
            <span className="eyebrow">{t.rail.eyebrow}</span>
            <h2 className="h2">{t.rail.title}</h2>
          </div>
          <div className="s7-rail-track">
            {t.rail.items.map((item, index) => (
              <figure key={item.caption} className="s7-rail-item">
                <img src={`/photos/g${index + 1}.jpg`} alt={item.caption} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="s7-specs">
          <div className="wrap s7-specs-inner">
            <Reveal>
              <span className="eyebrow">{t.specs.eyebrow}</span>
              <h2 className="h2">{t.specs.title}</h2>
            </Reveal>
            <Reveal delay={60} className="s7-table">
              {t.specs.rows.map((row) => (
                <div key={row.label} className="s7-row">
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="craft" className="s7-craft">
          <div className="wrap s7-craft-inner">
            <Reveal className="s7-craft-photos">
              <img src="/photos/story.jpg" alt={t.craft.photoAlt} loading="lazy" />
              <img src="/photos/story2.jpg" alt={t.craft.photoAlt2} loading="lazy" />
            </Reveal>
            <Reveal delay={70} className="s7-craft-copy">
              <span className="eyebrow">{t.craft.eyebrow}</span>
              <h2 className="h2">{t.craft.title}</h2>
              <p className="lede">{t.craft.body}</p>
              <p className="lede">{t.craft.body2}</p>
              <p className="s7-cap">{t.craft.caption}</p>
            </Reveal>
          </div>
        </section>

        <section id="collection" className="s7-lineup">
          <div className="wrap">
            <Reveal className="s7-lineup-head">
              <span className="eyebrow">{t.lineup.eyebrow}</span>
              <h2 className="h2">{t.lineup.title}</h2>
              <p className="lede">{t.lineup.intro}</p>
            </Reveal>
            <div className="s7-lineup-grid">
              {t.lineup.items.map((item, index) => (
                <Reveal key={item.name} delay={index * 60} className={`s7-piece ${open === index ? 'is-open' : ''}`}>
                  <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                    <img src={`/photos/p${index + 1}.jpg`} alt={item.name} loading="lazy" />
                    <span className="s7-piece-head">
                      <span>
                        <strong>{item.name}</strong>
                        <em>{item.meta}</em>
                      </span>
                      <Plus size={15} weight="bold" />
                    </span>
                  </button>
                  <div className="s7-piece-body">
                    <p>{item.detail}</p>
                    <span className="s7-price">{item.price}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="enquire" className="s7-enquire">
          <div className="wrap s7-enquire-inner">
            <Reveal className="s7-enquire-copy">
              <span className="eyebrow">{t.enquire.eyebrow}</span>
              <h2 className="h2">{t.enquire.title}</h2>
              <p className="lede">{t.enquire.body}</p>
              <p className="s7-cap">{t.enquire.note}</p>
            </Reveal>
            <Reveal delay={70} className="s7-enquire-form">
              <SiteForm labels={t.form} layout="stacked" />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="s7-footer">
        <div className="wrap s7-footer-inner">
          <div className="s7-footer-brand">
            <p className="s7-brand">{BRAND}</p>
            <p className="small">{t.footer.blurb}</p>
          </div>
          {t.footer.columns.map((column) => (
            <div key={column.title} className="s7-footer-col">
              <h4>{column.title}</h4>
              {column.links.map((link) => (
                <a key={link} href="#top" className="small">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="wrap s7-footer-base">
          <p className="small">{t.footer.copyright}</p>
          <div className="s7-legal">
            <button type="button" className="link-btn" onClick={() => setLegal('privacy')}>
              {t.footer.privacy}
            </button>
            <button type="button" className="link-btn" onClick={() => setLegal('terms')}>
              {t.footer.terms}
            </button>
          </div>
        </div>
      </footer>

      <CookieBanner
        slug={SLUG}
        text={t.footer.cookieText}
        accept={t.footer.cookieAccept}
        decline={t.footer.cookieDecline}
        privacyLabel={t.footer.privacy}
        onPrivacy={() => setLegal('privacy')}
      />
      <LegalDialog
        open={legal !== null}
        title={legal === 'terms' ? t.footer.terms : t.footer.privacy}
        body={legal === 'terms' ? t.footer.termsBody : t.footer.privacyBody}
        closeLabel={t.footer.legalClose}
        onClose={() => setLegal(null)}
      />
    </div>
  )
}
