import type { Metadata } from 'next';
import Link from 'next/link';
import type { Lang } from '@/lib/i18n';
import { contactEmail, mailto, paths, scholarUrl, shared, topics, type Topic } from '@/lib/consulting';
import { CountUp } from './CountUp';
import { IntervalChart } from './IntervalChart';
import { RiskMap } from './RiskMap';

type PageKey = Topic | 'hub';

export function consultingMetadata(lang: Lang, page: PageKey): Metadata {
  const { metaTitle: title, description } = page === 'hub' ? shared[lang].hub : topics[lang][page];
  return {
    title,
    description,
    alternates: {
      canonical: paths[lang][page],
      languages: { en: paths.en[page], es: paths.es[page] },
    },
    openGraph: {
      title,
      description,
      url: paths[lang][page],
      locale: lang === 'es' ? 'es_ES' : 'en_GB',
      images: ['/images/tanganyika.jpg'],
    },
  };
}

function ConsultingHeader({ lang, page }: { lang: Lang; page: PageKey }) {
  const { hub, nav } = shared[lang];
  const { title, tagline } = page === 'hub' ? hub : topics[lang][page];
  const otherLang: Lang = lang === 'es' ? 'en' : 'es';
  const tabs: Topic[] = ['data', 'biodiversity'];

  return (
    <header id="header">
      <div className="content">
        <div className="inner">
          <h1>{title}</h1>
          <p>{tagline}</p>
        </div>
      </div>
      <nav>
        <ul>
          <li>
            <Link href={paths[lang].home}>{nav.home}</Link>
          </li>
          {tabs
            .filter((topic) => topic !== page)
            .map((topic) => (
              <li key={topic}>
                <Link href={paths[lang][topic]}>{topics[lang][topic].title}</Link>
              </li>
            ))}
          <li>
            <Link href={paths[otherLang][page]} hrefLang={otherLang}>
              {nav.other}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function ConsultingHub({ lang }: { lang: Lang }) {
  const { hub } = shared[lang];
  const options: Topic[] = ['data', 'biodiversity'];

  return (
    <>
      <ConsultingHeader lang={lang} page="hub" />
      <div id="main" lang={lang}>
        <article className="consulting">
          <h2 className="major">{hub.heading}</h2>
          {hub.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <div className="consulting-options">
            {options.map((topic) => (
              <Link key={topic} href={paths[lang][topic]} className="consulting-option">
                <strong>{topics[lang][topic].title}</strong>
                <span>{topics[lang][topic].card}</span>
              </Link>
            ))}
          </div>
          <p>
            {hub.contact} <a href={mailto()}>{contactEmail}</a>
          </p>
        </article>
      </div>
    </>
  );
}

export function ConsultingPage({ lang, topic }: { lang: Lang; topic: Topic }) {
  const c = shared[lang];
  const t = topics[lang][topic];
  const contactButton = (
    <a href={mailto(t.mailSubject)} className="button primary">
      {c.cta}
    </a>
  );

  return (
    <>
      <ConsultingHeader lang={lang} page={topic} />
      <div id="main" lang={lang}>
        <article className="consulting">
          <h2 className="major">{c.servicesTitle}</h2>
          {t.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <ul className="services">
            {t.services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{contactButton}</p>

          <h2 className="major">{c.casesTitle}</h2>
          <p>{c.casesIntro}</p>
          {t.cases.map((item) => (
            <section key={item.id} id={item.id} className="case">
              <h3>{item.title}</h3>
              <p className="case-figure">
                <strong>
                  <CountUp value={item.figure.value} lang={lang} />
                </strong>{' '}
                {item.figure.label}
              </p>
              <dl>
                <dt>{c.labels.problem}</dt>
                <dd>{item.problem}</dd>
                <dt>{c.labels.method}</dt>
                <dd>{item.method}</dd>
                <dt>{c.labels.result}</dt>
                <dd>{item.result}</dd>
                <dt>{c.labels.part}</dt>
                <dd>{item.part}</dd>
              </dl>
              {item.chart && <IntervalChart chart={item.chart} lang={lang} />}
              {item.map && <RiskMap map={item.map} />}
              <ul className="case-links">
                {item.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="case-more">
            {c.more.before}
            <a href={scholarUrl} target="_blank" rel="noreferrer">
              {c.more.link}
            </a>
            {c.more.after}
          </p>

          <h2 className="major">{c.stepsTitle}</h2>
          <ol>
            {c.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <h3>{c.closingTitle}</h3>
          <p>{c.closing}</p>
          <p>{contactButton}</p>
          <p>
            <a href={mailto()}>{contactEmail}</a>
          </p>
        </article>
      </div>
    </>
  );
}
