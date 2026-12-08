import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const description =
  'Dr Fernando (Nando) Mateos-González: biólogo de campo, doctor en Comportamiento Animal, biólogo de conservación en ALKA Wildlife, guía de expediciones y creador de Bioblogia.net, la web en español sobre salidas profesionales en biología y conservación.';

export const metadata: Metadata = {
  title: 'Dr Fernando Mateos-González',
  description,
  openGraph: {
    type: 'profile',
    locale: 'es_ES',
    url: 'https://fernandomateos.com/es',
    title: 'Dr Fernando Mateos-González',
    description,
    images: ['/images/tanganyika.jpg'],
  },
};

export default function EsLayout({ children }: { children: ReactNode }) {
  return children;
}
