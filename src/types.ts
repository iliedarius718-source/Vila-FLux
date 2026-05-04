import { BOOKING_URL } from './constants';

export interface Room {
  id: string;
  name: string;
  category: 'Standard' | 'Duplex' | 'Apartment';
  guests: string;
  area: string;
  rooms: string;
  bed: string;
  description: string;
  images: string[];
  bookingUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  link: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const ROOMS: Room[] = [
  {
    id: 'standard-room',
    name: 'Cameră Standard',
    category: 'Standard',
    guests: '2 persoane',
    area: '20 mp',
    rooms: '1 cameră',
    bed: 'Pat matrimonial',
    description: 'Camere curate și funcționale, dotate cu baie proprie, balcon, aer condiționat, televizor și WiFi gratuit. Ideale pentru cupluri sau familii mici.',
    images: [
      '/POZE FLUX/camera 1.jpg',
      '/POZE FLUX/camera 3.jpg',
      '/POZE FLUX/camera baie(3).jpg'
    ],
    bookingUrl: BOOKING_URL
  },
  {
    id: 'duplex-room',
    name: 'Duplex Spațios',
    category: 'Duplex',
    guests: '3 persoane',
    area: '45 mp',
    rooms: '2 niveluri',
    bed: 'Pat matrimonial + Canapea extensibilă',
    description: 'Unitate de cazare pe două niveluri, perfectă pentru grupuri sau familii mari. Include zonă de relaxare cu tapet exotic și baie modernă cu cadă.',
    images: [
      '/POZE FLUX/duplex 2.jpg',
      '/POZE FLUX/duplex 3.jpg',
      '/POZE FLUX/duplex1.jpg',
      '/POZE FLUX/duplex 4.jpg'
    ],
    bookingUrl: BOOKING_URL
  },
  {
    id: 'apartment-room',
    name: 'Apartament Modern',
    category: 'Apartment',
    guests: '4 persoane',
    area: '40 mp',
    rooms: '2 camere',
    bed: 'Pat matrimonial + Canapea extensibilă',
    description: 'Apartamente luminoase cu design minimalist, mobilier alb-negru și accente colorate. Oferă intimitate și spațiu generos pentru un sejur prelungit.',
    images: [
      '/POZE FLUX/aparatament 2.jpg',
      '/POZE FLUX/apartament 4.jpg',
      '/POZE FLUX/apartament 1.jpg',
      '/POZE FLUX/apartament 3.jpg'
    ],
    bookingUrl: BOOKING_URL
  }
];

export const SERVICES: Service[] = [
  {
    id: 'garden',
    title: 'Grădină',
    description: 'Spații verzi cu umbră, iarbă și colțuri liniștite pentru socializare sau relaxare după o zi la plajă.',
    longDescription: 'Grădina noastră este o oază de liniște, perfectă pentru a vă relaxa după o zi petrecută pe plajă. Oferim spații verzi generoase, zone cu umbră naturală și mobilier de exterior confortabil pentru socializare.',
    image: '/POZE FLUX/curte 5.00.03.jpeg',
    images: [
      '/POZE FLUX/curte 5.00.03.jpeg',
      '/POZE FLUX/curte 4.59.47.jpeg',
      '/POZE FLUX/curte 2.jpg',
      '/POZE FLUX/curte.jpg'
    ],
    link: '#'
  },
  {
    id: 'terrace',
    title: 'Terasă',
    description: 'Zonă amenajată pentru relaxare în aer liber, ideală pentru a savura cafeaua de dimineață.',
    longDescription: 'Terasa noastră este locul ideal pentru a vă începe ziua cu o cafea sau pentru a vă relaxa seara. Este complet utilată și oferă o atmosferă primitoare.',
    image: '/POZE FLUX/terasa 1.58.44.jpeg',
    images: [
      '/POZE FLUX/terasa 1.58.44.jpeg',
      '/POZE FLUX/terasa 2.jpg',
      '/POZE FLUX/terasa3.jpg'
    ],
    link: '#'
  },
  {
    id: 'playground',
    title: 'Loc de Joacă',
    description: 'Zonă dedicată copiilor, cu tobogan, leagăne și coș de baschet, pentru distracția celor mici.',
    longDescription: 'Cei mici se vor bucura de un loc de joacă sigur și distractiv, dotat cu tobogan, leagăne și un coș de baschet. Este locul perfect unde copiii își pot consuma energia în timp ce părinții se relaxează.',
    image: '/POZE FLUX/loc de joaca 1.00.37.jpeg',
    images: [
      '/POZE FLUX/loc de joaca 1.00.37.jpeg',
      '/POZE FLUX/loc de joaca 2.02.09.jpeg',
      '/POZE FLUX/loc de joaca 3.jpg'
    ],
    link: '#'
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: '01',
    title: '300m până la Plajă',
    description: 'Doar câteva minute de mers pe jos te despart de nisipul fin și apa mării.',
    image: '/POZE FLUX/exterior 1.59.23.jpeg'
  },
  {
    id: '02',
    title: 'Curte Interioară',
    description: 'Spațiu generos pentru relaxare în aer liber, dotat cu băncuțe și zone verzi.',
    image: '/POZE FLUX/curte 2.jpg'
  },
  {
    id: '03',
    title: 'Vouchere de Vacanță',
    description: 'Acceptăm tichete și carduri de vacanță ca metodă de plată pentru sejurul tău.',
    image: '/POZE FLUX/curte 4.59.47.jpeg'
  },
  {
    id: '04',
    title: 'Wi-Fi Gratuit',
    description: 'Conexiune de mare viteză disponibilă în toate camerele și spațiile comune.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '05',
    title: 'Parcare Privată',
    description: 'Locuri de parcare asigurate pentru oaspeții noștri în incinta sau în fața proprietății.',
    image: '/POZE FLUX/curte 5.00.03.jpeg'
  },
  {
    id: '06',
    title: 'Serviciu Menajer',
    description: 'Curățenie zilnică și schimbarea lenjeriei pentru un confort sporit pe durata sejurului.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  }
];
