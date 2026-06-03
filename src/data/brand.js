import banner2 from '../assets/banner2.png';
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';

export const WHATSAPP_NUMBER = '573226682060';

export const hero = {
  image: banner2,
  eyebrow: 'Jwayner Studios // Drop 01',
  title: 'Estravagancia Urbana',
  copy: 'Cortes sobredimensionados, algodon pesado y una lectura silenciosa de la calle en Cali.',
};

export const featuredCollection = {
  kicker: 'Drop 01',
  title: 'Free Soul',
  copy: 'Built from heavyweight cotton and inspired by Cali street culture. A monochrome archive of oversized silhouettes, raw texture and restrained detail.',
  image: img4,
};

export const storySlides = [
  {
    id: 'weight',
    label: '01 / Weight',
    title: '240 GSM prepared for the street.',
    copy: 'Heavy cotton gives each garment structure, shadow and presence. The weight is intentional, built to hold a boxy silhouette without losing ease.',
    image: img1,
    chips: ['240 GSM', 'Heavy Cotton'],
  },
  {
    id: 'shape',
    label: '02 / Cut',
    title: 'Boxy volume, lowered shoulders.',
    copy: 'The fit is relaxed but controlled: wide sleeves, dropped shoulders and a shorter body create a clean architectural profile.',
    image: img2,
    chips: ['Boxy Fit', 'Dropped Shoulder'],
  },
  {
    id: 'wash',
    label: '03 / Treatment',
    title: 'Washed by hand, never repeated.',
    copy: 'Each acid wash treatment creates small irregularities across folds, seams and edges. Every piece carries its own surface history.',
    image: img3,
    chips: ['Acid Wash', 'Unique Finish'],
  },
];

export const lookbookSlides = [
  {
    id: 1,
    image: img2,
    label: 'Look 01',
    title: 'Contraluz industrial',
    copy: 'Oversized cotton, low contrast styling and metallic details against the city edge.',
  },
  {
    id: 2,
    image: img3,
    label: 'Look 02',
    title: 'Capas y volumen',
    copy: 'Wide fleece and structured tops designed for movement, heat and evening light.',
  },
  {
    id: 3,
    image: img4,
    label: 'Look 03',
    title: 'Detalles de hierro',
    copy: 'Quiet hardware, visible seams and a restrained silhouette define the drop.',
  },
];
