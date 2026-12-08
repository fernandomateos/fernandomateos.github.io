import type { Metadata } from 'next';
import './globals.css';
import type { ReactNode } from 'react';
import { BodyWithPreload } from '@/components/BodyWithPreload';
import { PersonJsonLd } from '@/lib/person';

const description =
  'Dr Fernando (Nando) Mateos-González: Spanish field biologist, PhD in Animal Behaviour, conservation biologist with ALKA Wildlife, expedition leader and founder of Bioblogia.net, the Spanish-language site on biology and conservation careers.';

export const metadata: Metadata = {
  metadataBase: new URL('https://fernandomateos.com'),
  title: 'Dr Fernando Mateos-González',
  description,
  openGraph: {
    type: 'profile',
    url: 'https://fernandomateos.com/',
    siteName: 'Dr Fernando Mateos-González',
    title: 'Dr Fernando Mateos-González',
    description,
    images: ['/images/tanganyika.jpg'],
  },
  icons: {
    icon: '/images/ICON.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <BodyWithPreload>
        <PersonJsonLd />
        <div id="wrapper">
          {children}
          <footer id="footer">
            <p className="copyright">
              &copy; Fernando Mateos-González. 
                      </p>
          </footer>
        </div>
        <div id="bg" />
      </BodyWithPreload>
    </html>
  );
}

