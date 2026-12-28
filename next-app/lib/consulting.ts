import type { Lang } from './i18n';

// Every figure and every "my part" line below comes from the published paper it links to
// (methods, results and author-contribution statements). Check the paper before editing one.

export type Topic = 'data' | 'biodiversity';

export type IntervalChartData = {
  title: string;
  xLabel: string;
  yLabel: string;
  max: number;
  ticks: number[];
  decimals?: number;
  reference?: { value: number; label: string };
  rows: { label: string; value: number; low: number; high: number }[];
  note: string;
};

export type MapData = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  legend: string;
  note: string;
};

export type Case = {
  id: string;
  title: string;
  figure: { value: number; label: string };
  problem: string;
  method: string;
  result: string;
  part: string;
  links: { label: string; href: string }[];
  chart?: IntervalChartData;
  map?: MapData;
};

export type TopicContent = {
  title: string;
  metaTitle: string;
  description: string;
  tagline: string;
  card: string;
  intro: string[];
  services: string[];
  mailSubject: string;
  cases: Case[];
};

export type SharedContent = {
  hub: {
    title: string;
    metaTitle: string;
    description: string;
    tagline: string;
    heading: string;
    intro: string[];
    contact: string;
  };
  nav: { home: string; other: string };
  servicesTitle: string;
  casesTitle: string;
  casesIntro: string;
  labels: { problem: string; method: string; result: string; part: string };
  more: { before: string; link: string; after: string };
  stepsTitle: string;
  steps: string[];
  closingTitle: string;
  closing: string;
  cta: string;
};

export const contactEmail = 'fernando@bioblogia.net';
export const scholarUrl = 'https://scholar.google.se/citations?user=bwM4wj0AAAAJ';

export const paths: Record<Lang, { home: string; hub: string } & Record<Topic, string>> = {
  en: {
    home: '/',
    hub: '/consulting',
    data: '/consulting/data-analysis',
    biodiversity: '/consulting/biodiversity',
  },
  es: {
    home: '/es',
    hub: '/es/consultoria',
    data: '/es/consultoria/analisis-de-datos',
    biodiversity: '/es/consultoria/biodiversidad',
  },
};

const papers = {
  covid: 'https://doi.org/10.1098/rsos.230408',
  covidCode: 'https://github.com/astaaudzi/covid_angling',
  angling: 'https://doi.org/10.1016/j.fishres.2022.106410',
  anglingCode: 'https://github.com/astaaudzi/anglerCounts',
  desman:
    'https://en.alkawildlife.eu/publications/no-refuge-from-pollution-ingestion-of-synthetic-debris-by-the-endangered-iberian-desman-galemys-pyrenaicus-in-freshwater-ecosystems-of-spain',
  riskMap: 'https://doi.org/10.32800/abc.2023.46.0127',
  gardens: 'https://doi.org/10/gsjg87',
  otter: 'https://doi.org/10.1016/j.envres.2025.122818',
};

// Audzijonyte, Mateos-González et al. 2023, Table 3, first lockdown (ratio, 95% CI).
const lockdownRows = (labels: [string, string, string, string]) => [
  { label: labels[0], value: 3.8, low: 3.6, high: 4.0 },
  { label: labels[1], value: 2.7, low: 2.5, high: 2.9 },
  { label: labels[2], value: 2.2, low: 2.0, high: 2.5 },
  { label: labels[3], value: 1.2, low: 1.0, high: 1.5 },
];

// Dainys et al. 2022, Table 2, surveyed area, mornings only (estimate, 95% interval).
const anglerRows = (labels: [string, string]) => [
  { label: labels[0], value: 25126, low: 20086, high: 31603 },
  { label: labels[1], value: 26696, low: 14256, high: 58201 },
];

const riskMapImage = { src: '/images/risk-map-miroslav.webp', width: 1200, height: 1413 };
export const riskColours = ['#ebebeb', '#fdd0a2', '#fd9a4b', '#ee6a12', '#c23f02', '#6f2003'];

const sharedEn: SharedContent = {
  hub: {
    title: 'Consulting',
    metaTitle: 'Consulting in data analysis and biodiversity | Dr Fernando Mateos-González',
    description:
      'Consulting in ecological data analysis and biodiversity by Dr Fernando Mateos-González, field biologist and data analyst, with examples from published studies.',
    tagline: 'Data analysis and biodiversity',
    heading: 'What do you need?',
    intro: [
      "I'm a field biologist and data analyst. I help research teams, NGOs, public bodies and companies answer questions about nature.",
      'On each page you will find what I can do for you and examples from published studies.',
    ],
    contact: 'Not sure which one you need? Write to me and tell me about it:',
  },
  nav: { home: 'Home', other: 'Español' },
  servicesTitle: 'How I can help',
  casesTitle: 'Examples of my work',
  casesIntro:
    'These examples are published studies I did with other scientists. For each study I tell you which part was mine, and you can read the original paper.',
  labels: { problem: 'The question', method: 'The approach', result: 'The result', part: 'My part' },
  more: { before: 'You can find the rest of my papers on ', link: 'Google Scholar', after: '.' },
  stepsTitle: 'How we would work',
  steps: [
    'You write to me with your question, the data you have and your deadline.',
    'We talk by video call, and I tell you if I can help and how.',
    'I send you a written proposal with the tasks, the dates and the price.',
    'I do the work and show you partial results along the way.',
    'You get the results, the code and a clear explanation of what they mean.',
  ],
  closingTitle: 'Do you only have the question?',
  closing: 'You can also write to me before you collect any data. The best time to ask for help is before the sampling starts.',
  cta: 'Tell me about your project',
};

const sharedEs: SharedContent = {
  hub: {
    title: 'Consultoría',
    metaTitle: 'Consultoría en análisis de datos y biodiversidad | Dr Fernando Mateos-González',
    description:
      'Consultoría en análisis de datos ecológicos y biodiversidad del Dr. Fernando Mateos-González, biólogo de campo y analista de datos, con ejemplos de estudios publicados.',
    tagline: 'Análisis de datos y biodiversidad',
    heading: '¿Qué necesitas?',
    intro: [
      'Soy biólogo de campo y analista de datos. Ayudo a equipos de investigación, ONG, administraciones y empresas a responder preguntas sobre la naturaleza.',
      'En cada página tienes lo que puedo hacer por ti y ejemplos de estudios publicados.',
    ],
    contact: '¿No sabes cuál de las dos necesitas? Escríbeme y me lo cuentas:',
  },
  nav: { home: 'Inicio', other: 'English' },
  servicesTitle: 'En qué te ayudo',
  casesTitle: 'Ejemplos de mi trabajo',
  casesIntro:
    'Estos ejemplos son estudios publicados que he hecho con otros científicos. En cada estudio te digo qué parte hice yo, y puedes leer el artículo original.',
  labels: { problem: 'La pregunta', method: 'El método', result: 'El resultado', part: 'Mi parte' },
  more: { before: 'El resto de mis artículos está en ', link: 'Google Scholar', after: '.' },
  stepsTitle: 'Cómo trabajaríamos',
  steps: [
    'Me escribes con tu pregunta, los datos que tienes y tu plazo.',
    'Hablamos por videollamada, y te digo si puedo ayudarte y cómo.',
    'Te mando una propuesta por escrito con las tareas, las fechas y el precio.',
    'Hago el trabajo y te voy enseñando resultados parciales.',
    'Recibes los resultados, el código y una explicación clara de lo que significan.',
  ],
  closingTitle: '¿Sólo tienes la pregunta?',
  closing: 'También puedes escribirme antes de recoger ningún dato. El mejor momento para pedir ayuda es antes de empezar a muestrear.',
  cta: 'Cuéntame tu proyecto',
};

const dataEn: TopicContent = {
  title: 'Data analysis',
  metaTitle: 'Ecological data analysis consulting | Dr Fernando Mateos-González',
  description:
    'Consulting in ecological data analysis with R: messy or very large datasets, statistical models, charts and maps. Examples from published studies in Lithuania and Spain.',
  tagline: 'From messy data to a clear answer',
  card: 'You have data, or you are about to collect it, and you need a clear answer.',
  intro: [
    'You have data, or you are about to collect it, and you need to know what it says. I help you from planning what to measure to explaining what came out.',
    "I have worked with R for over 15 years, and I was a researcher and data analyst at the Nature Research Centre in Lithuania. I'm also a field biologist, so I know what it takes to collect each row. If your data can't answer the question, I will tell you.",
  ],
  services: [
    'Cleaning and joining messy or very large datasets',
    'Statistical models in R, chosen to fit your question',
    'Charts and maps that people outside your team can understand',
    'Documented code, so you can repeat the analysis without me',
    'Sampling design, before you go out to collect data',
    'Help with the analysis and the writing of papers and reports',
  ],
  mailSubject: 'Data analysis enquiry',
  cases: [
    {
      id: 'app-data',
      title: 'Measuring fishing in four countries with data from a fish finder',
      figure: { value: 332541, label: 'fishing trips analysed' },
      problem:
        'Did people go fishing more during the COVID-19 lockdowns? Many countries do not ask anglers to report their trips, so there are hardly any large-scale estimates.',
      method:
        'We used the anonymous records of a portable fish finder from 2018 to 2021 in Lithuania, Germany, the Czech Republic and Denmark. With mixed models, we compared the trips during each lockdown with those expected without one.',
      result:
        'During the first lockdown there were between 1.2 and 3.8 times as many trips as expected. In Lithuania, Germany and the Czech Republic the increase lasted until the end of 2021. In Denmark, trips later fell below what was expected.',
      part: 'I took part in the study design, prepared the data, wrote the analysis in R, made the charts and wrote the first draft. I am a corresponding author, with Asta Audzijonyte from the Nature Research Centre.',
      links: [
        { label: 'Paper in Royal Society Open Science (2023)', href: papers.covid },
        { label: 'Data and code', href: papers.covidCode },
      ],
      chart: {
        title: 'Fishing during the first lockdown, spring 2020',
        xLabel: 'Fishing trips compared with those expected without a lockdown (times)',
        yLabel: 'Country',
        max: 4.5,
        ticks: [0, 1, 2, 3, 4],
        decimals: 1,
        reference: { value: 1, label: 'As expected' },
        rows: lockdownRows(['Lithuania', 'Germany', 'Czech Republic', 'Denmark']),
        note: 'The dot is the estimate and the line is the 95% confidence interval.',
      },
    },
    {
      id: 'drones',
      title: 'Counting anglers with drones and sonar on a Lithuanian reservoir',
      figure: { value: 2980, label: 'anglers counted from the air' },
      problem:
        'How many people fish in a 65 km² reservoir in a year? Counts from the shore or from a boat take a long time and can be inaccurate.',
      method:
        'We combined 39 drone flights over the Kaunas reservoir, spread over a year, with anonymous fish finder records. We estimated the yearly total with two methods, one based on the drones and one based on the sonar, to see if they agreed.',
      result:
        'The two methods gave similar results: about 25,000 and 27,000 anglers a year in the area and hours surveyed. For the whole reservoir, that means nearly 110,000 fishing trips a year.',
      part: 'I prepared the data, wrote the analysis code, made charts and worked on the first draft with the team at the Nature Research Centre in Lithuania.',
      links: [
        { label: 'Paper in Fisheries Research (2022)', href: papers.angling },
        { label: 'Data and code', href: papers.anglingCode },
      ],
      chart: {
        title: 'Two methods, a similar answer',
        xLabel: 'Anglers per year in the surveyed area, mornings only',
        yLabel: 'Method',
        max: 66000,
        ticks: [0, 20000, 40000, 60000],
        rows: anglerRows(['Drones', 'Sonar']),
        note: 'The dot is the estimate and the line is the 95% interval. The sonar estimate is less precise.',
      },
    },
    {
      id: 'small-samples',
      title: 'Getting honest conclusions from a few samples',
      figure: { value: 52, label: 'samples from a species that is very hard to find' },
      problem:
        'Do textile fibres and plastics reach the Iberian desman, an endangered mammal that lives in mountain rivers?',
      method:
        'The team analysed 52 droppings from five river basins in Spain and identified each particle by infrared spectroscopy. I described the data in detail, with charts and tables, and checked what so few samples could support.',
      result:
        'The droppings contained human-made debris in 32.7% of the samples (17 of 52). More than 90% were textile fibres. The samples are enough to show that the species is exposed to pollution. They are too few for fine comparisons, and the paper says so.',
      part: 'I analysed the data in R and made the tables and charts. I am the last author of the paper, in the team led by Álvaro Luna.',
      links: [{ label: 'Paper in Environmental Pollution (2026)', href: papers.desman }],
    },
  ],
};

const dataEs: TopicContent = {
  title: 'Análisis de datos',
  metaTitle: 'Consultoría en análisis de datos ecológicos | Dr Fernando Mateos-González',
  description:
    'Consultoría en análisis de datos ecológicos con R: datos desordenados o muy grandes, modelos estadísticos, gráficas y mapas. Ejemplos de estudios publicados en Lituania y España.',
  tagline: 'De los datos desordenados a una respuesta clara',
  card: 'Tienes datos, o vas a recogerlos, y necesitas una respuesta clara.',
  intro: [
    'Tienes datos, o vas a recogerlos, y necesitas saber qué dicen. Te ayudo desde planificar qué medir hasta explicar lo que ha salido.',
    'Llevo más de 15 años trabajando con R, y fui investigador y analista de datos en el Nature Research Centre de Lituania. También soy biólogo de campo, así que sé lo que cuesta conseguir cada fila de la tabla. Si tus datos no dan para responder a la pregunta, te lo digo.',
  ],
  services: [
    'Limpieza y unión de datos desordenados o muy grandes',
    'Modelos estadísticos en R, elegidos según tu pregunta',
    'Gráficas y mapas que se entienden fuera de tu equipo',
    'Código documentado, para que puedas repetir el análisis sin mí',
    'Diseño del muestreo, antes de salir a recoger datos',
    'Ayuda con el análisis y la redacción de artículos e informes',
  ],
  mailSubject: 'Consulta sobre análisis de datos',
  cases: [
    {
      id: 'app-data',
      title: 'Medir la pesca en cuatro países con los datos de un sónar',
      figure: { value: 332541, label: 'salidas de pesca analizadas' },
      problem:
        '¿Salió la gente a pescar más durante los confinamientos de la COVID-19? Muchos países no piden a los pescadores que declaren sus salidas, así que apenas hay estimaciones a gran escala.',
      method:
        'Usamos los registros anónimos de un sónar de pesca portátil, de 2018 a 2021, en Lituania, Alemania, República Checa y Dinamarca. Con modelos mixtos, comparamos las salidas de cada confinamiento con las esperables si no lo hubiera habido.',
      result:
        'En el primer confinamiento, las salidas fueron entre 1,2 y 3,8 veces las esperables. En Lituania, Alemania y República Checa el aumento duró hasta el final de 2021. En Dinamarca, las salidas cayeron después por debajo de lo esperable.',
      part: 'Participé en el diseño del estudio, preparé los datos, programé el análisis en R, hice las gráficas y escribí el primer borrador. Soy autor de correspondencia, junto a Asta Audzijonyte, del Nature Research Centre.',
      links: [
        { label: 'Artículo en Royal Society Open Science (2023)', href: papers.covid },
        { label: 'Datos y código', href: papers.covidCode },
      ],
      chart: {
        title: 'La pesca en el primer confinamiento, primavera de 2020',
        xLabel: 'Salidas de pesca respecto a las esperables sin confinamiento (veces)',
        yLabel: 'País',
        max: 4.5,
        ticks: [0, 1, 2, 3, 4],
        decimals: 1,
        reference: { value: 1, label: 'Lo esperable' },
        rows: lockdownRows(['Lituania', 'Alemania', 'República Checa', 'Dinamarca']),
        note: 'El punto es la estimación y la línea es el intervalo de confianza del 95 %.',
      },
    },
    {
      id: 'drones',
      title: 'Contar pescadores con drones y sónar en un embalse de Lituania',
      figure: { value: 2980, label: 'pescadores contados desde el aire' },
      problem:
        '¿Cuánta gente pesca al año en un embalse de 65 km²? Los conteos desde la orilla o en barca llevan mucho tiempo y pueden ser poco precisos.',
      method:
        'Combinamos 39 vuelos de dron sobre el embalse de Kaunas, repartidos en un año, con registros anónimos de sónares de pesca. Estimamos el total anual con dos métodos, uno basado en los drones y otro en el sónar, para ver si coincidían.',
      result:
        'Los dos métodos dieron resultados parecidos: unos 25.000 y 27.000 pescadores al año en la zona y las horas muestreadas. En todo el embalse, eso supone cerca de 110.000 salidas de pesca al año.',
      part: 'Preparé los datos, programé el análisis, hice gráficas y trabajé en el primer borrador con el equipo del Nature Research Centre de Lituania.',
      links: [
        { label: 'Artículo en Fisheries Research (2022)', href: papers.angling },
        { label: 'Datos y código', href: papers.anglingCode },
      ],
      chart: {
        title: 'Dos métodos, una respuesta parecida',
        xLabel: 'Pescadores al año en la zona muestreada, sólo por las mañanas',
        yLabel: 'Método',
        max: 66000,
        ticks: [0, 20000, 40000, 60000],
        rows: anglerRows(['Drones', 'Sónar']),
        note: 'El punto es la estimación y la línea es el intervalo del 95 %. La estimación con sónar es menos precisa.',
      },
    },
    {
      id: 'small-samples',
      title: 'Sacar conclusiones honestas de pocas muestras',
      figure: { value: 52, label: 'muestras de una especie muy difícil de encontrar' },
      problem:
        '¿Llegan las fibras textiles y los plásticos al desmán ibérico, un mamífero en peligro que vive en ríos de montaña?',
      method:
        'El equipo analizó 52 excrementos de cinco cuencas de España e identificó cada partícula por espectroscopía infrarroja. Yo describí los datos en detalle, con gráficas y tablas, y comprobé qué permitían concluir tan pocas muestras.',
      result:
        'El 32,7 % de las muestras (17 de 52) tenía residuos de origen humano. Más del 90 % de los residuos eran fibras textiles. Las muestras bastan para demostrar que la especie está expuesta a la contaminación. Son pocas para hacer comparaciones finas, y el artículo lo dice.',
      part: 'Analicé los datos en R e hice las tablas y las gráficas. Soy el último autor del artículo, en el equipo de Álvaro Luna.',
      links: [{ label: 'Artículo en Environmental Pollution (2026)', href: papers.desman }],
    },
  ],
};

const biodiversityEn: TopicContent = {
  title: 'Biodiversity',
  metaTitle: 'Biodiversity consulting | Dr Fernando Mateos-González',
  description:
    'Biodiversity consulting: wildlife surveys and monitoring, species distribution models, risk maps and conflicts between wildlife and human activity. Examples from published studies.',
  tagline: 'Wildlife monitoring and conservation',
  card: 'You need to know which species you have, how they are doing or how to live alongside them.',
  intro: [
    'You need to know which species you have, how they are doing or how to live alongside them. I help you choose what to measure, collect the data and turn it into decisions.',
    'I have worked in biology and conservation for over 20 years, in public administration, NGOs, research centres and companies. Since 2018 I have collaborated with ALKA Wildlife on wildlife monitoring in Central Europe, and I have done biodiversity inventories with drones in Ecuador.',
  ],
  services: [
    'Design of wildlife surveys and monitoring programmes',
    'Biodiversity assessments and field inventories',
    'Species distribution models',
    'Risk maps for conflicts between wildlife and human activity',
    'Field trials to test conservation measures',
    'Independent review of protocols, data and reports',
  ],
  mailSubject: 'Biodiversity enquiry',
  cases: [
    {
      id: 'risk-map',
      title: 'A map that warns of conflicts between farming and an endangered species',
      figure: { value: 16007, label: 'plots assessed one by one' },
      problem:
        'The European ground squirrel is an endangered species that also eats crops. Where could the next conflict with farmers appear?',
      method:
        'We located 3,122 burrow openings over 1,076 hectares in three farming areas of the Czech Republic. We combined the density of burrows, how far the animals can move and the use of each plot.',
      result:
        'The maps score the risk of crop damage plot by plot. With them, managers can talk to farmers and prevent the damage before it happens.',
      part: 'I took part in the study design and the field work, and I wrote the paper. I am the corresponding author. Lukáš Poledník did the spatial analysis.',
      links: [{ label: 'Paper in Animal Biodiversity and Conservation (2023)', href: papers.riskMap }],
      map: {
        ...riskMapImage,
        alt: 'Map of the plots around Miroslav, coloured by risk of crop damage. The plots with the highest risk are grouped to the southwest of the town, and most of the farmland around them has a low risk.',
        title: 'Risk of crop damage by ground squirrels in Miroslav (Czech Republic)',
        legend: 'Risk of damage, from 0 (minimal) to 5 (highest)',
        note: 'Map drawn from the data published by ALKA Wildlife (Poledník and Poledníková, 2021).',
      },
    },
    {
      id: 'gardens',
      title: 'Testing a simple way to protect crops without harming wildlife',
      figure: { value: 18, label: 'crop varieties tested' },
      problem: 'Can you grow vegetables next to a colony of 400 ground squirrels?',
      method:
        'For two years we planted 18 crop varieties in an orchard where the ground squirrels moved freely. We tested wire fences and cold frames on 13 plots, and followed the crops with camera traps and weekly visits.',
      result:
        'The protected plots gave an average of 9.6 plants at harvest, and the unprotected plots we compared them with gave none. Simple barriers work, as long as they are checked after heavy rain.',
      part: 'I took part in the study design and the field work, analysed the data with Kateřina Poledníková and wrote the paper. I am the first author.',
      links: [{ label: 'Paper in Animal Biodiversity and Conservation (2023)', href: papers.gardens }],
    },
    {
      id: 'otters',
      title: 'Using otters to detect pollution in rivers',
      figure: { value: 5, label: 'European countries sampled' },
      problem: 'Do synthetic fibres and plastics reach the predators of European rivers?',
      method:
        'The team collected otter droppings from rivers in Spain, Italy, Austria, the Czech Republic and the Netherlands, and searched them for human-made debris.',
      result:
        'Nearly 23% of the samples contained debris, mostly fibres. Spain had the largest amount and the widest variety. Droppings are collected without disturbing the animals, so the otter can work as a sentinel of pollution.',
      part: 'I am the last author of the paper, in the team led by Álvaro Luna.',
      links: [{ label: 'Paper in Environmental Research (2025)', href: papers.otter }],
    },
  ],
};

const biodiversityEs: TopicContent = {
  title: 'Biodiversidad',
  metaTitle: 'Consultoría en biodiversidad | Dr Fernando Mateos-González',
  description:
    'Consultoría en biodiversidad: muestreos y seguimiento de fauna, modelos de distribución de especies, mapas de riesgo y conflictos entre fauna y actividad humana. Ejemplos de estudios publicados.',
  tagline: 'Seguimiento de fauna y conservación',
  card: 'Necesitas saber qué especies tienes, cómo están o cómo convivir con ellas.',
  intro: [
    'Necesitas saber qué especies tienes, cómo están o cómo convivir con ellas. Te ayudo a elegir qué medir, a recoger los datos y a convertirlos en decisiones.',
    'Llevo más de 20 años trabajando en biología y conservación, en la administración, ONG, centros de investigación y empresas. Desde 2018 colaboro con ALKA Wildlife en el seguimiento de fauna en Europa Central, y he hecho inventarios de biodiversidad con drones en Ecuador.',
  ],
  services: [
    'Diseño de muestreos y programas de seguimiento de fauna',
    'Evaluaciones de biodiversidad e inventarios de campo',
    'Modelos de distribución de especies',
    'Mapas de riesgo de conflictos entre fauna y actividad humana',
    'Ensayos de campo para probar medidas de conservación',
    'Revisión independiente de protocolos, datos e informes',
  ],
  mailSubject: 'Consulta sobre biodiversidad',
  cases: [
    {
      id: 'risk-map',
      title: 'Un mapa que avisa de conflictos entre la agricultura y una especie en peligro',
      figure: { value: 16007, label: 'parcelas evaluadas una a una' },
      problem:
        'La ardilla terrestre europea es una especie en peligro que también se come los cultivos. ¿Dónde puede aparecer el próximo conflicto con los agricultores?',
      method:
        'Localizamos 3.122 bocas de madriguera en 1.076 hectáreas de tres zonas agrícolas de República Checa. Combinamos la densidad de madrigueras, la distancia que pueden recorrer los animales y el uso de cada parcela.',
      result:
        'Los mapas puntúan el riesgo de daños parcela a parcela. Con ellos, los gestores pueden hablar con los agricultores y prevenir los daños antes de que ocurran.',
      part: 'Participé en el diseño del estudio y en el trabajo de campo, y escribí el artículo. Soy el autor de correspondencia. El análisis espacial lo hizo Lukáš Poledník.',
      links: [{ label: 'Artículo en Animal Biodiversity and Conservation (2023)', href: papers.riskMap }],
      map: {
        ...riskMapImage,
        alt: 'Mapa de las parcelas de Miroslav, coloreadas según el riesgo de daños en los cultivos. Las parcelas de mayor riesgo están juntas, al suroeste del pueblo, y la mayor parte del campo de alrededor tiene un riesgo bajo.',
        title: 'Riesgo de daños de la ardilla terrestre en los cultivos de Miroslav (República Checa)',
        legend: 'Riesgo de daños, de 0 (mínimo) a 5 (máximo)',
        note: 'Mapa dibujado con los datos publicados por ALKA Wildlife (Poledník y Poledníková, 2021).',
      },
    },
    {
      id: 'gardens',
      title: 'Probar una forma sencilla de proteger cultivos sin dañar a la fauna',
      figure: { value: 18, label: 'variedades de cultivo probadas' },
      problem: '¿Se puede tener un huerto junto a una colonia de 400 ardillas terrestres?',
      method:
        'Durante dos años plantamos 18 variedades de cultivo entre frutales, en una finca donde las ardillas se movían con libertad. Probamos vallas de malla y cajoneras en 13 parcelas, y seguimos los cultivos con cámaras trampa y visitas semanales.',
      result:
        'Las parcelas protegidas dieron una media de 9,6 plantas en la cosecha, y las parcelas sin proteger con las que las comparamos no dieron ninguna. Las barreras sencillas funcionan, siempre que se revisen después de lluvias fuertes.',
      part: 'Participé en el diseño del estudio y en el trabajo de campo, analicé los datos con Kateřina Poledníková y escribí el artículo. Soy el primer autor.',
      links: [{ label: 'Artículo en Animal Biodiversity and Conservation (2023)', href: papers.gardens }],
    },
    {
      id: 'otters',
      title: 'Usar a las nutrias para detectar contaminación en los ríos',
      figure: { value: 5, label: 'países europeos muestreados' },
      problem: '¿Llegan las fibras sintéticas y los plásticos a los depredadores de los ríos europeos?',
      method:
        'El equipo recogió excrementos de nutria en ríos de España, Italia, Austria, República Checa y Países Bajos, y buscó en ellos residuos de origen humano.',
      result:
        'Casi el 23 % de las muestras tenía residuos, sobre todo fibras. España fue el país con más cantidad y más variedad. Los excrementos se recogen sin molestar a los animales, así que la nutria puede servir como centinela de la contaminación.',
      part: 'Soy el último autor del artículo, en el equipo de Álvaro Luna.',
      links: [{ label: 'Artículo en Environmental Research (2025)', href: papers.otter }],
    },
  ],
};

export const shared: Record<Lang, SharedContent> = { en: sharedEn, es: sharedEs };
export const topics: Record<Lang, Record<Topic, TopicContent>> = {
  en: { data: dataEn, biodiversity: biodiversityEn },
  es: { data: dataEs, biodiversity: biodiversityEs },
};

export function mailto(subject?: string): string {
  return `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
}

export function formatNumber(value: number, lang: Lang, decimals = 0): string {
  const [integer, fraction] = value.toFixed(decimals).split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'es' ? '.' : ',');
  return fraction ? `${grouped}${lang === 'es' ? ',' : '.'}${fraction}` : grouped;
}
