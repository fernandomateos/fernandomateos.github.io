import type { Metadata } from 'next';
import Link from 'next/link';
import { getCv } from '@/lib/cv';

export const metadata: Metadata = {
  title: 'CV | Dr Fernando Mateos-González',
  description:
    'Currículum de Fernando Mateos-González: ecólogo de la conservación, análisis de datos y docencia. Experiencia, proyectos, publicaciones y docencia.',
  alternates: { canonical: '/es/cv', languages: { en: '/cv' } },
};

export default function CvPageEs() {
  const cv = getCv('es');
  return (
    <>
      <header id="header">
        <div className="content">
          <div className="inner">
            <h1>{cv.title}</h1>
            <p>{cv.subtitle}</p>
          </div>
        </div>
        <nav>
          <ul>
            <li>
              <Link href="/es">Inicio</Link>
            </li>
            <li>
              <a href="/cv/Fernando-Mateos-Gonzalez-CV-es.pdf" download>
                PDF
              </a>
            </li>
            <li>
              <Link href="/cv">English</Link>
            </li>
          </ul>
        </nav>
      </header>
      <div id="main">
        <article className="cv" dangerouslySetInnerHTML={{ __html: cv.html }} />
      </div>
    </>
  );
}
