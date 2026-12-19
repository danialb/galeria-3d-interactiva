/**
 * Las 8 obras de la sala (docs/RECURSOS.md, «Cuadros»). Todas son de dominio
 * público y sus imágenes, de la colección Open Access del Metropolitan
 * Museum of Art (CC0). Los textos los redactó Claude a partir de la ficha del
 * Met y están **por revisar** por el autor.
 */

export interface TextoBilingue {
  readonly es: string;
  readonly en: string;
}

export interface Obra {
  readonly id: string;
  /** Hueco de `datos/sala.ts` donde cuelga. */
  readonly hueco: string;
  readonly titulo: TextoBilingue;
  readonly autor: string;
  readonly fecha: TextoBilingue;
  readonly texto: TextoBilingue;
  /** Ruta dentro de `public/` de la imagen a 512 px. */
  readonly imagen: string;
  /** Ancho y alto de la imagen en píxeles (para la proporción del lienzo). */
  readonly anchoPx: number;
  readonly altoPx: number;
  /** Número del objeto en la colección del Met. */
  readonly idMet: number;
  readonly enlace: string;
  readonly licencia: string;
}

const LICENCIA_MET = 'Dominio público (Open Access del Met, CC0)';
const enlaceMet = (id: number) =>
  `https://www.metmuseum.org/art/collection/search/${id}`;

export const OBRAS: readonly Obra[] = [
  {
    id: 'goya-manuel-osorio',
    hueco: 'sur-1',
    titulo: {
      es: 'Manuel Osorio Manrique de Zúñiga',
      en: 'Manuel Osorio Manrique de Zúñiga',
    },
    autor: 'Francisco de Goya',
    fecha: { es: '1787–88', en: '1787–88' },
    texto: {
      es: 'Retrato del hijo pequeño de los condes de Altamira, vestido de rojo. Sujeta con un cordel una urraca que lleva en el pico la tarjeta de Goya, mientras tres gatos la miran fijamente desde la sombra.',
      en: 'Portrait of the young son of the Counts of Altamira, dressed in red. He holds a magpie on a string, with Goya’s calling card in its beak, while three cats stare at it from the shadows.',
    },
    imagen: 'obras/goya-manuel-osorio-512.jpg',
    anchoPx: 377,
    altoPx: 512,
    idMet: 436545,
    enlace: enlaceMet(436545),
    licencia: LICENCIA_MET,
  },
  {
    id: 'greco-vista-toledo',
    hueco: 'sur-2',
    titulo: { es: 'Vista de Toledo', en: 'View of Toledo' },
    autor: 'El Greco',
    fecha: { es: 'h. 1599–1600', en: 'ca. 1599–1600' },
    texto: {
      es: 'Uno de los primeros paisajes de la pintura española. El Greco, que vivió en Toledo, cambia de sitio algunos edificios de la ciudad y la envuelve en un cielo de tormenta.',
      en: 'One of the earliest landscapes in Spanish painting. El Greco, who lived in Toledo, moved some of the city’s buildings around and wrapped it in a stormy sky.',
    },
    imagen: 'obras/greco-vista-toledo-512.jpg',
    anchoPx: 455,
    altoPx: 512,
    idMet: 436575,
    enlace: enlaceMet(436575),
    licencia: LICENCIA_MET,
  },
  {
    id: 'van-gogh-campo-trigo',
    hueco: 'sur-3',
    titulo: {
      es: 'Campo de trigo con cipreses',
      en: 'Wheat Field with Cypresses',
    },
    autor: 'Vincent van Gogh',
    fecha: { es: '1889', en: '1889' },
    texto: {
      es: 'Pintado en Saint-Rémy, en el sur de Francia, durante su estancia en el sanatorio. Los cipreses, el trigo y las nubes se mueven con las mismas pinceladas onduladas.',
      en: 'Painted in Saint-Rémy, in the south of France, during his stay at the asylum. The cypresses, the wheat and the clouds move with the same wavy brushstrokes.',
    },
    imagen: 'obras/van-gogh-campo-trigo-512.jpg',
    anchoPx: 512,
    altoPx: 408,
    idMet: 436535,
    enlace: enlaceMet(436535),
    licencia: LICENCIA_MET,
  },
  {
    id: 'hokusai-gran-ola',
    hueco: 'este-1',
    titulo: {
      es: 'Bajo la ola de Kanagawa (La gran ola)',
      en: 'Under the Wave off Kanagawa (The Great Wave)',
    },
    autor: 'Katsushika Hokusai',
    fecha: { es: 'h. 1830–32', en: 'ca. 1830–32' },
    texto: {
      es: 'Grabado en madera de la serie «Treinta y seis vistas del monte Fuji». Una ola enorme amenaza a tres barcas, y el Fuji, al fondo, parece diminuto.',
      en: 'Woodblock print from the series “Thirty-six Views of Mount Fuji”. A huge wave looms over three boats, and Mount Fuji, in the distance, looks tiny.',
    },
    imagen: 'obras/hokusai-gran-ola-512.jpg',
    anchoPx: 512,
    altoPx: 344,
    idMet: 45434,
    enlace: enlaceMet(45434),
    licencia: LICENCIA_MET,
  },
  {
    id: 'bruegel-segadores',
    hueco: 'este-2',
    titulo: { es: 'Los segadores', en: 'The Harvesters' },
    autor: 'Pieter Bruegel el Viejo',
    fecha: { es: '1565', en: '1565' },
    texto: {
      es: 'Forma parte de una serie de seis cuadros sobre las épocas del año, de la que se conservan cinco. Unos campesinos siegan el trigo y otros comen y descansan a la sombra de un peral.',
      en: 'Part of a series of six paintings of the times of the year, five of which survive. Some peasants harvest the wheat while others eat and rest in the shade of a pear tree.',
    },
    imagen: 'obras/bruegel-segadores-512.jpg',
    anchoPx: 512,
    altoPx: 378,
    idMet: 435809,
    enlace: enlaceMet(435809),
    licencia: LICENCIA_MET,
  },
  {
    id: 'vermeer-joven-jarra',
    hueco: 'norte-1',
    titulo: {
      es: 'Joven con una jarra de agua',
      en: 'Young Woman with a Water Pitcher',
    },
    autor: 'Johannes Vermeer',
    fecha: { es: 'h. 1662', en: 'ca. 1662' },
    texto: {
      es: 'Una mujer abre una ventana con una mano y sujeta una jarra con la otra. La luz que entra por la izquierda, tan propia de Vermeer, tiñe de azul la toca y la pared.',
      en: 'A woman opens a window with one hand and holds a pitcher with the other. The light coming in from the left, so typical of Vermeer, tints her headdress and the wall with blue.',
    },
    imagen: 'obras/vermeer-joven-jarra-512.jpg',
    anchoPx: 455,
    altoPx: 512,
    idMet: 437881,
    enlace: enlaceMet(437881),
    licencia: LICENCIA_MET,
  },
  {
    id: 'rembrandt-aristoteles',
    hueco: 'norte-2',
    titulo: {
      es: 'Aristóteles con un busto de Homero',
      en: 'Aristotle with a Bust of Homer',
    },
    autor: 'Rembrandt',
    fecha: { es: '1653', en: '1653' },
    texto: {
      es: 'Encargado por un coleccionista siciliano. El filósofo apoya la mano en un busto del poeta Homero y lleva una cadena de oro con la imagen de Alejandro Magno, su alumno.',
      en: 'Commissioned by a Sicilian collector. The philosopher rests his hand on a bust of the poet Homer and wears a gold chain bearing the image of Alexander the Great, his pupil.',
    },
    imagen: 'obras/rembrandt-aristoteles-512.jpg',
    anchoPx: 485,
    altoPx: 512,
    idMet: 437394,
    enlace: enlaceMet(437394),
    licencia: LICENCIA_MET,
  },
  {
    id: 'degas-clase-danza',
    hueco: 'norte-3',
    titulo: { es: 'La clase de danza', en: 'The Dance Class' },
    autor: 'Edgar Degas',
    fecha: { es: '1874', en: '1874' },
    texto: {
      es: 'Un maestro de ballet dirige la clase mientras las bailarinas esperan su turno, se estiran o se rascan la espalda. Degas pinta el cansancio y la espera, no el espectáculo.',
      en: 'A ballet master leads the class while the dancers wait their turn, stretch or scratch their backs. Degas paints the tiredness and the waiting, not the show.',
    },
    imagen: 'obras/degas-clase-danza-512.jpg',
    anchoPx: 475,
    altoPx: 512,
    idMet: 438817,
    enlace: enlaceMet(438817),
    licencia: LICENCIA_MET,
  },
];

/** Lados de los cuadros en KTX2 para la escena (docs/OBJETIVOS.md §4). */
export type LadoCuadro = 512 | 1024;

/** Ruta dentro de `public/` del cuadro en KTX2 (la escena 3D). */
export function rutaCuadro(obra: Pick<Obra, 'id'>, lado: LadoCuadro): string {
  return `obras/${obra.id}-${String(lado)}.ktx2`;
}
