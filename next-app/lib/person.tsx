// Structured data (schema.org Person) so search engines and AI assistants can identify
// Fernando Mateos-González without having to open the About panel.
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://fernandomateos.com/#person',
  name: 'Fernando Mateos-González',
  alternateName: ['Nando Mateos-González', 'Nando Mateos', 'Fernando Mateos', 'Bioblogo'],
  honorificPrefix: 'Dr',
  url: 'https://fernandomateos.com',
  image: 'https://fernandomateos.com/images/tanganyika.jpg',
  jobTitle: 'Conservation biologist, science communicator and expedition leader',
  description:
    'Spanish field biologist with a PhD in Animal Behaviour (University of Barcelona). Former postdoctoral researcher at Uppsala University, the Max Planck Institute for Ornithology and the University of Texas at Austin. Conservation biologist with ALKA Wildlife, career mentor for Conservation Careers, and founder of Bioblogia.net, the Spanish-language site on biology and conservation careers, with its weekly newsletter Las Biotapas.',
  email: 'mailto:fernando@bioblogia.net',
  nationality: 'Spanish',
  knowsLanguage: ['es', 'en'],
  knowsAbout: [
    'Conservation biology',
    'Animal behaviour',
    'Behavioural ecology',
    'Biodiversity',
    'Species distribution modelling',
    'Ecological data analysis',
    'Biodiversity consulting',
    'R',
    'Science communication',
    'Biology careers',
    'Expedition leadership',
  ],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Extremadura' },
    { '@type': 'CollegeOrUniversity', name: 'University of Barcelona' },
  ],
  affiliation: [
    { '@type': 'Organization', name: 'ALKA Wildlife', url: 'https://www.alkawildlife.eu/' },
    { '@type': 'Organization', name: 'Conservation Careers', url: 'https://www.conservation-careers.com/' },
  ],
  founder: { '@type': 'Organization', name: 'Bioblogia.net', url: 'https://www.bioblogia.net' },
  sameAs: [
    'https://www.bioblogia.net/p/fernando-mateos-gonzalez.html',
    'https://www.linkedin.com/in/fernandomateosgonzalez/',
    'https://scholar.google.se/citations?user=bwM4wj0AAAAJ',
    'https://twitter.com/Bioblogo',
    'https://x.com/Bioblogo',
    'https://www.instagram.com/bioblogo/',
    'https://github.com/fernandomateos',
  ],
};

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
    />
  );
}
