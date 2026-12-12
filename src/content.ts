/**
 * CONTENIDO EDITABLE DE SVSLASER
 * ==============================
 * Todo el texto, enlaces e imágenes del sitio se controlan desde este archivo.
 * Los valores marcados con `[Dato pendiente]` son provisionales: reemplazalos
 * con la información real del negocio antes de publicar.
 */

// Número de WhatsApp en formato internacional, sin "+", espacios ni guiones.
// Ejemplo Argentina: "54911223344"
export const WHATSAPP_NUMBER = '[Dato pendiente]';

export const CONTACT = {
  whatsapp: WHATSAPP_NUMBER,
  instagram: 'https://instagram.com/[dato-pendiente]',
  location: '[Dato pendiente — ciudad y dirección]',
  schedules: [
    { days: 'Lunes a viernes', hours: '[Dato pendiente]' },
    { days: 'Sábados', hours: '[Dato pendiente]' },
  ],
  email: '[Dato pendiente]',
};

/** Construye el enlace a WhatsApp con un mensaje precargado. */
export function whatsappLink(message: string): string {
  if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER.startsWith('[Dato pendiente')) {
    return '#contacto';
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
];

export const HERO = {
  eyebrow: 'Tecnología láser',
  title: 'Precisión que se ve en cada detalle',
  description:
    '[Texto provisional] SVSLASER ofrece servicios de tecnología láser con terminación de calidad y atención personalizada. Reemplazá este párrafo con la presentación real del negocio.',
  primaryCta: 'Solicitar presupuesto',
  secondaryCta: 'Ver nuestros trabajos',
};

export interface Service {
  name: string;
  description: string;
  benefit: string;
  image: string;
  imageAlt: string;
}

/**
 * SERVICIOS — reemplazá estos elementos con los servicios reales.
 * Duplicá un bloque `{ ... }` por cada servicio adicional.
 */
export const SERVICES: Service[] = [
  {
    name: '[Servicio 1 — editar]',
    description:
      'Descripción breve del servicio. Explicá qué trabajás y en qué materiales o formatos.',
    benefit: 'Beneficio principal para el cliente.',
    image:
      'https://images.pexels.com/photos/7254428/pexels-photo-7254428.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Máquina láser trabajando sobre una pieza de madera',
  },
  {
    name: '[Servicio 2 — editar]',
    description:
      'Descripción breve del servicio. Explicá qué trabajás y en qué materiales o formatos.',
    benefit: 'Beneficio principal para el cliente.',
    image:
      'https://images.pexels.com/photos/7254410/pexels-photo-7254410.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Máquina de grabado láser en funcionamiento',
  },
  {
    name: '[Servicio 3 — editar]',
    description:
      'Descripción breve del servicio. Explicá qué trabajás y en qué materiales o formatos.',
    benefit: 'Beneficio principal para el cliente.',
    image:
      'https://images.pexels.com/photos/7254420/pexels-photo-7254420.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Grabadora láser de precisión enfocando una superficie',
  },
];

export interface GalleryItem {
  src: string;
  alt: string;
  /** Alto relativo para la grilla tipo masonry: 1 = normal, 2 = más alta. */
  tall?: boolean;
}

/**
 * GALERÍA — las imágenes actuales son de archivo y sirven como referencia de
 * maquetado. Reemplazalas por fotografías reales de trabajos de SVSLASER.
 */
export const GALLERY: GalleryItem[] = [
  {
    src: 'https://images.pexels.com/photos/7254410/pexels-photo-7254410.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
  {
    src: 'https://images.pexels.com/photos/29988985/pexels-photo-29988985.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/7254467/pexels-photo-7254467.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
  {
    src: 'https://images.pexels.com/photos/13625514/pexels-photo-13625514.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/7254419/pexels-photo-7254419.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
  {
    src: 'https://images.pexels.com/photos/30983996/pexels-photo-30983996.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/7254457/pexels-photo-7254457.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
  {
    src: 'https://images.pexels.com/photos/29988988/pexels-photo-29988988.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
];

export const ABOUT = {
  title: 'Sobre nosotros',
  paragraphs: [
    '[Texto provisional] Presentación del negocio: contá acá quién es SVSLASER, cómo empezó y qué hace todos los días.',
    '[Texto provisional] Filosofía de trabajo y compromiso con la calidad, la precisión y la atención al detalle.',
  ],
};

/**
 * DIFERENCIALES — puntos que destacan al negocio.
 * Solo afirmá capacidades ya confirmadas.
 */
export const DIFFERENTIALS = [
  {
    title: 'Calidad de terminación',
    description: '[Editar] Detalle del estándar de terminación del trabajo.',
  },
  {
    title: 'Precisión',
    description: '[Editar] Detalle del nivel de precisión del equipo y el proceso.',
  },
  {
    title: 'Atención personalizada',
    description: '[Editar] Cómo acompañás al cliente durante el proyecto.',
  },
  {
    title: 'Cumplimiento de plazos',
    description: '[Editar] Compromiso con los tiempos de entrega acordados.',
  },
  {
    title: 'Tecnología y equipamiento',
    description: '[Editar] Equipos y tecnología con la que trabajás.',
  },
];

export const CTA = {
  title: '¿Tenés un proyecto en mente?',
  description:
    'Contanos qué necesitás y te respondemos con un presupuesto sin compromiso.',
  primaryCta: 'Solicitar presupuesto',
  whatsappCta: 'Escribinos por WhatsApp',
};

export const FOOTER = {
  legal:
    '[Editar] Avisos legales del negocio (razón social, condición frente al IVA, etc.).',
  copyright: `© ${new Date().getFullYear()} SVSLASER. Todos los derechos reservados.`,
};
