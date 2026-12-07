export const contact = {
  email: 'post@bluemedia.no',
  city: 'Bergen, Norge',
}

export const hero = {
  titleLines: ['Systemutvikling for', 'bedrift og forbruker'],
  intro:
    'BlueMedia utvikler programvareløsninger og digitale plattformer. Vi jobber med hele verdikjeden, fra teknisk arkitektur og produktdesign til drift, mediekjøp og vekststrategi.',
}

export const about = {
  title: 'Om BlueMedia',
  paragraphs: [
    'BlueMedia er et norsk teknologiselskap med base i Bergen. Vi utvikler programvare og digitale tjenester for kunder i ulike bransjer, og kombinerer teknisk gjennomføringskraft med kommersiell forståelse.',
    'Vår erfaring innenfor mediekjøp og vekststrategi fra tidligere prosjekter og kunder gjør oss i stand til å angripe etablerte markeder.',
  ],
}

export interface ProductLink {
  label: string
  url: string
}

export interface Product {
  name: string
  domain: string
  url: string
  country: string
  description: string
  links: ProductLink[]
}

/** Våre egne produkter. Vanlige <a>-lenker uten rel, så de følges. Lenketeksten er på produktets eget språk. */
export const products = {
  title: 'Våre produkter',
  intro:
    'BlueMedia eier og driver digitale øvingstjenester for offentlige prøver og sertifiseringer i Norden. Hver tjeneste har egne spørsmålsbanker, prøveeksamener i samme format som den ekte prøven og forklaring på hvert svar.',
  items: [
    {
      name: 'Teorihuset',
      domain: 'teorihuset.no',
      url: 'https://teorihuset.no/',
      country: 'Norge',
      description: 'Øvingsprøver til norske prøver for serveringsbransjen, drosje og statsborgerskap.',
      links: [
        { label: 'Etablererprøven', url: 'https://teorihuset.no/bevilling/etablerer' },
        { label: 'Drosjeprøven', url: 'https://teorihuset.no/drosjeproven/' },
        { label: 'Statsborgerprøven', url: 'https://teorihuset.no/statsborgerproven/' },
      ],
    },
    {
      name: 'Teorihuset Sverige',
      domain: 'teorihuset.se',
      url: 'https://teorihuset.se/',
      country: 'Sverige',
      description: 'Övningsprov inför svenska kunskapsprov för tillstånd, yrkestrafik och certifiering.',
      links: [
        { label: 'Kunskapsprovet för serveringstillstånd', url: 'https://teorihuset.se/servering/' },
        { label: 'Kunskapsprovet för taxiförarlegitimation', url: 'https://teorihuset.se/taxi/' },
        { label: 'Provet för trafiktillstånd', url: 'https://teorihuset.se/trafiktillstand/' },
        { label: 'ADR-provet (farligt gods)', url: 'https://teorihuset.se/adr/' },
        { label: 'Certifiering som kontrollansvarig', url: 'https://teorihuset.se/kontrollansvarig/' },
        { label: 'Ordningsvakt – slutprov', url: 'https://teorihuset.se/ordningsvakt/' },
        { label: 'Medborgarskapsprovet', url: 'https://teorihuset.se/medborgarskap/' },
      ],
    },
    {
      name: 'Koetalo',
      domain: 'koetalo.fi',
      url: 'https://koetalo.fi/',
      country: 'Finland',
      description: 'Harjoituskokeet suomalaisiin ammatti- ja lupakokeisiin.',
      links: [
        { label: 'Taksiyrittäjäkoe', url: 'https://koetalo.fi/taksiyrittajakoe/' },
        { label: 'Taksinkuljettajan koe', url: 'https://koetalo.fi/taksinkuljettajan-koe/' },
        { label: 'Sähköturvallisuustutkinto', url: 'https://koetalo.fi/sahkoturvallisuustutkinto/' },
        { label: 'Liikenneyrittäjäkoe', url: 'https://koetalo.fi/liikenneyrittajatutkinto/' },
      ],
    },
    {
      name: 'LKV-tutkinto',
      domain: 'lkvtutkinto.fi',
      url: 'https://lkvtutkinto.fi/',
      country: 'Finland',
      description: 'Harjoituskokeet LKV-kokeeseen (kiinteistönvälittäjän tutkinto).',
      links: [
        { label: 'LKV-koe – harjoitus', url: 'https://lkvtutkinto.fi/' },
        { label: 'Ilmainen LKV-harjoituskoe', url: 'https://lkvtutkinto.fi/ilmainen-koe' },
      ],
    },
    {
      name: 'Hygieniapassiharjoitus',
      domain: 'hygieniapassiharjoitus.fi',
      url: 'https://hygieniapassiharjoitus.fi/',
      country: 'Finland',
      description: 'Harjoittelu hygieniaosaamistestiin (hygieniapassi).',
      links: [
        { label: 'Hygieniapassitesti – harjoitus', url: 'https://hygieniapassiharjoitus.fi/' },
        { label: 'Hygieniapassin kysymykset', url: 'https://hygieniapassiharjoitus.fi/kysymykset/' },
      ],
    },
    {
      name: 'Prøvehuset',
      domain: 'proevehuset.dk',
      url: 'https://proevehuset.dk/',
      country: 'Danmark',
      description: 'Øveprøver til de danske prøver for statsborgerskab og permanent ophold.',
      links: [
        { label: 'Indfødsretsprøven', url: 'https://proevehuset.dk/indfoedsret/' },
        { label: 'Medborgerskabsprøven', url: 'https://proevehuset.dk/medborgerskab/' },
      ],
    },
  ] satisfies Product[],
}

export const portfolio = {
  clientsTitle: 'Kunder og prosjekter',
  clients: [
    'Appfabrikken',
    'Betong Bergen',
    'Defendor Security',
    'Frøya Cafe',
    'Garanti Media',
    'Lillestrøm Tannhelse',
    'Mediapartneren',
    'Milano Pizzeria Sartor',
    'NurDent',
    'Tip Topp Burger',
    'Ure Lodge',
    'Vestland Omsorg',
    'xConnect Solutions',
  ],
}

export const partner = {
  title: 'Samarbeid',
  name: 'Mediapartneren AS',
  url: 'https://www.mediapartneren.no/',
  logo: '/mediapartneren-logo.svg',
  body: 'BlueMedia har et aktivt samarbeid med Mediapartneren AS, der vi bistår med kundeleveranse og rådgivning inn mot deres prosjekter og kunder.',
}

export const footer = {
  title: 'Ta kontakt',
  body: 'Fortell oss hva du vil bygge.',
}
