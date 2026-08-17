import type { ImageMetadata } from 'astro';

// Importación de renders de personajes
import abigailImg from '../assets/Imagenes/Personajes/abigail-roberts.png';
import arthurImg from '../assets/Imagenes/Personajes/arthur-morgan-render.png';
import billImg from '../assets/Imagenes/Personajes/bill-williamson.png';
import charlesImg from '../assets/Imagenes/Personajes/charles-smith.png';
import dutchImg from '../assets/Imagenes/Personajes/dutch.png';
import hoseaImg from '../assets/Imagenes/Personajes/hosea.png';
import jackImg from '../assets/Imagenes/Personajes/jack-marston.png';
import javierImg from '../assets/Imagenes/Personajes/javier-escuella.png';
import johnImg from '../assets/Imagenes/Personajes/john-marston.png';
import karenImg from '../assets/Imagenes/Personajes/karen-jones.png';
import lennyImg from '../assets/Imagenes/Personajes/lenny-summers.png';
import straussImg from '../assets/Imagenes/Personajes/leopold-strauss.png';
import maryBethImg from '../assets/Imagenes/Personajes/mary-beth-gaskill.png';
import micahImg from '../assets/Imagenes/Personajes/micah-bell.png';
import mollyImg from '../assets/Imagenes/Personajes/molly-o-shea.png';
import pearsonImg from '../assets/Imagenes/Personajes/pearson.png';
import sadieImg from '../assets/Imagenes/Personajes/sadie-adler.png';
import susanImg from '../assets/Imagenes/Personajes/susan-grimshaw.png';
import tillyImg from '../assets/Imagenes/Personajes/tilly-jackson.png';
import uncleImg from '../assets/Imagenes/Personajes/uncle.png';

// Importación de imágenes de fondo
import campoBg from '../assets/Imagenes/Fondo/campo.webp';
import desiertoBg from '../assets/Imagenes/Fondo/desierto.webp';
import grizzliesBg from '../assets/Imagenes/Fondo/grizzlies-west.jpg';
import montanasBg from '../assets/Imagenes/Fondo/montañas.jpg';
import valentineBg from '../assets/Imagenes/Fondo/valentine.jpg';

export interface Character {
  id: string;
  name: string;
  alias: string;
  description: string;
  role: string;
  image: ImageMetadata;
  bgImage: ImageMetadata;
  themeColor: string;
}

export const characters: Character[] = [
  {
    id: 'arthur-morgan',
    name: 'Arthur Morgan',
    alias: 'El Forajido',
    description: 'El ejecutor más confiable y hábil de la banda de Van der Linde desde su juventud. Un hombre leal guiado por su propio código de honor en un mundo que ya no quiere forajidos.',
    role: 'Teniente de la Banda / Ejecutor Principal',
    image: arthurImg,
    bgImage: montanasBg,
    themeColor: '#cc0000'
  },
  {
    id: 'john-marston',
    name: 'John Marston',
    alias: 'El Cicatriz',
    description: 'Huérfano acogido por Dutch a los doce años. Tras una vida de violencia, busca proteger a su familia y dejar atrás los días de sangre en la frontera.',
    role: 'Pistolero / Futuro Granjero',
    image: johnImg,
    bgImage: desiertoBg,
    themeColor: '#d4af37'
  },
  {
    id: 'dutch-van-der-linde',
    name: 'Dutch van der Linde',
    alias: 'El Jefe',
    description: 'El carismático e idealista líder de la banda. Sueña con una vida libre de las cadenas de la civilización moderna, cueste lo que cueste.',
    role: 'Líder de la Banda',
    image: dutchImg,
    bgImage: valentineBg,
    themeColor: '#8b0000'
  },
  {
    id: 'hosea-matthews',
    name: 'Hosea Matthews',
    alias: 'El Sabio',
    description: 'Cofundador de la banda y la voz de la razón. Con su astucia, encanto y experiencia, intenta mantener a salvo a la familia en momentos oscuros.',
    role: 'Cofundador / Estratega',
    image: hoseaImg,
    bgImage: grizzliesBg,
    themeColor: '#8c6d46'
  },
  {
    id: 'sadie-adler',
    name: 'Sadie Adler',
    alias: 'La Viuda Indomable',
    description: 'Tras perder a su esposo a manos de los O\'Driscoll, Sadie se transforma en una feroz cazadora de recompensas implacable y temida.',
    role: 'Pistolera / Cazadora de Recompensas',
    image: sadieImg,
    bgImage: campoBg,
    themeColor: '#d2691e'
  },
  {
    id: 'charles-smith',
    name: 'Charles Smith',
    alias: 'El Rastreador',
    description: 'Silencioso pero letal, experto en rastreo y combate. Un hombre profundamente moral que protege a los indefensos.',
    role: 'Rastreador / Cazador',
    image: charlesImg,
    bgImage: montanasBg,
    themeColor: '#2f4f4f'
  },
  {
    id: 'javier-escuella',
    name: 'Javier Escuella',
    alias: 'El Revolucionario',
    description: 'Exrevolucionario mexicano, pistolero apasionado y músico de campamento. Extremadamente leal a Dutch.',
    role: 'Pistolero / Explorador',
    image: javierImg,
    bgImage: desiertoBg,
    themeColor: '#b22222'
  },
  {
    id: 'bill-williamson',
    name: 'Bill Williamson',
    alias: 'El Soldado',
    description: 'Exsoldado licenciado con deshonor. De carácter impulsivo y agresivo, siempre listo para el combate pesado.',
    role: 'Músculo / Pistolero',
    image: billImg,
    bgImage: valentineBg,
    themeColor: '#708090'
  },
  {
    id: 'micah-bell',
    name: 'Micah Bell',
    alias: 'La Serpiente',
    description: 'Un pistolero salvaje, impredecible y despiadado que vive únicamente para el caos y su propia supervivencia.',
    role: 'Pistolero Recluta',
    image: micahImg,
    bgImage: grizzliesBg,
    themeColor: '#4a0e0e'
  },
  {
    id: 'lenny-summers',
    name: 'Lenny Summers',
    alias: 'El Joven',
    description: 'Joven culto y extremadamente hábil con las armas. Uno de los miembros más queridos y prometedores del campamento.',
    role: 'Pistolero',
    image: lennyImg,
    bgImage: campoBg,
    themeColor: '#cd853f'
  },
  {
    id: 'uncle',
    name: 'Uncle',
    alias: 'El Niño de un Solo Disparo',
    description: 'El viejo holgazán del campamento que afirma sufrir de "lumbago terminal". Siempre presente con historias y trago.',
    role: 'Veterano / Guardián del Campamento',
    image: uncleImg,
    bgImage: valentineBg,
    themeColor: '#a0522d'
  },
  {
    id: 'abigail-roberts',
    name: 'Abigail Roberts',
    alias: 'La Protectora',
    description: 'Una mujer fuerte que creció en las calles y hará todo lo necesario para asegurar un futuro pacífico para su hijo Jack.',
    role: 'Logística del Campamento / Madre',
    image: abigailImg,
    bgImage: campoBg,
    themeColor: '#bc8f8f'
  },
  {
    id: 'jack-marston',
    name: 'Jack Marston',
    alias: 'El Niño de la Banda',
    description: 'Hijo de John y Abigail, criado por toda la banda entre historias salvajes y la dura vida de campamento.',
    role: 'Hijo de la Banda',
    image: jackImg,
    bgImage: campoBg,
    themeColor: '#daa520'
  },
  {
    id: 'karen-jones',
    name: 'Karen Jones',
    alias: 'La Actriz',
    description: 'Una estafadora audaz capaz de embaucar a cualquiera en un atraco. De espíritu libre y amante de la fiesta.',
    role: 'Estafadora / Pistolera',
    image: karenImg,
    bgImage: valentineBg,
    themeColor: '#c71585'
  },
  {
    id: 'leopold-strauss',
    name: 'Herr Strauss',
    alias: 'El Prestamista',
    description: 'Contable austríaco sin escrúpulos que administra los préstamos de la banda y cobra deudas a los más vulnerables.',
    role: 'Tesorero / Prestamista',
    image: straussImg,
    bgImage: grizzliesBg,
    themeColor: '#556b2f'
  },
  {
    id: 'mary-beth-gaskill',
    name: 'Mary-Beth Gaskill',
    alias: 'La Soñadora',
    description: 'Una ladrona de guante blanco y soñadora que aspira a convertirse en escritora de novelas de romances y aventuras.',
    role: 'Estafadora / Lectora del Campamento',
    image: maryBethImg,
    bgImage: campoBg,
    themeColor: '#4682b4'
  },
  {
    id: 'molly-o-shea',
    name: 'Molly O\'Shea',
    alias: 'La Dama de Dublín',
    description: 'La compañera sentimental de Dutch. Una mujer irlandesa atrapada en un destino trágico al estar al lado de un líder en declive.',
    role: 'Compañera de Dutch',
    image: mollyImg,
    bgImage: valentineBg,
    themeColor: '#9932cc'
  },
  {
    id: 'pearson',
    name: 'Simon Pearson',
    alias: 'El Cocinero',
    description: 'Exmarinero encargado de la cocina y los suministros de cazas del campamento. Siempre dispuesto a contar batallitas del mar.',
    role: 'Cocinero / Carnicero',
    image: pearsonImg,
    bgImage: valentineBg,
    themeColor: '#d2b48c'
  },
  {
    id: 'susan-grimshaw',
    name: 'Susan Grimshaw',
    alias: 'La Matriarca',
    description: 'La jefa indiscutible de las operaciones diarias del campamento. Mantiene el orden y la disciplina con puño de hierro.',
    role: 'Administradora del Campamento',
    image: susanImg,
    bgImage: montanasBg,
    themeColor: '#800000'
  },
  {
    id: 'tilly-jackson',
    name: 'Tilly Jackson',
    alias: 'La Resiliente',
    description: 'Entró a la banda tras escapar de la banda de los Foreman. Resiliente, sabia y leal a la familia de Van der Linde.',
    role: 'Logística / Cuidadora',
    image: tillyImg,
    bgImage: campoBg,
    themeColor: '#e9967a'
  }
];
