import type { Metadata } from 'next';
import Link from 'next/link';
import { getCv } from '@/lib/cv';

export const metadata: Metadata = {
  title: 'CV | Dr Fernando Mateos-González',
  description:
    'Curriculum vitae of Fernando Mateos-González: conservation ecologist, data analyst and educator. Experience, projects, publications and teaching.',
  alternates: { canonical: '/cv', languages: { es: '/es/cv' } },
};

export default function CvPage() {
  const cv = getCv('en');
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
              <Link href="/">Home</Link>
            </li>
            <li>
              <a href="/cv/Fernando-Mateos-Gonzalez-CV.pdf" download>
                PDF
              </a>
            </li>
            <li>
              <Link href="/es/cv">Español</Link>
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
