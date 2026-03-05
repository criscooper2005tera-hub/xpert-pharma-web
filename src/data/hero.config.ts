// ════════════════════════════════════════════════════════════════
//  hero.config.ts  —  ÚNICO ARCHIVO A EDITAR POR EDICIÓN
//  Coloca la nueva foto en:  public/heroes/<nombre>.webp
// ════════════════════════════════════════════════════════════════

export type HeroMode = 'una-persona' | 'dos-personas';
export type FotoPosicion = 'izquierda' | 'derecha';

export interface LineaTitulo {
    texto: string;
    acento?: boolean; // true = texto en color dorado
}

export interface PersonaHero {
    nombre: string;
    cargo: string;
}

export interface HeroConfig {
    modo: HeroMode;
    empresa: string;           // empresa / laboratorio
    tituloLineas: LineaTitulo[]; // líneas del título principal
    link: string;              // URL del artículo completo
    boton: string;             // texto del botón CTA
    imagen: string;            // nombre del archivo en /public/heroes/
    fotoPosicion?: FotoPosicion; // solo aplica en modo 'una-persona'
    persona1?: PersonaHero;    // izquierda (dos-personas) o única (una-persona)
    persona2?: PersonaHero;    // solo para modo 'dos-personas' (derecha)
}

// ── CONFIGURACIÓN ACTIVA ─────────────────────────────────────────
export const heroConfig: HeroConfig = {
    modo: 'una-persona',
    fotoPosicion: 'izquierda',

    empresa: 'Neuraxpharm',
    tituloLineas: [
        { texto: 'NEUROLOGÍA CON' },
        { texto: 'VISIÓN GLOBAL', acento: true },
        { texto: 'Y ENFOQUE LOCAL' },
    ],
    link: '#',   // ← Reemplazar con la URL de la entrevista publicada
    boton: 'Ver Entrevista Ahora',
    imagen: 'hero-sanchez.webp', // ← Colocar la foto en public/heroes/

    persona1: {
        nombre: 'LENÍN SÁNCHEZ',
        cargo: 'Country Manager',
    },
};

// ── REFERENCIA: CONFIGURACIÓN EDICIÓN ANTERIOR ──────────────────
// Para regresar a la edición de Grupo Ferrer, descomenta este bloque
// y comenta el bloque "CONFIGURACIÓN ACTIVA" de arriba.
//
// export const heroConfig: HeroConfig = {
//   modo: 'dos-personas',
//
//   empresa: 'Grupo Ferrer México',
//   tituloLineas: [
//     { texto: 'CRECIMIENTO SOSTENIDO,' },
//     { texto: 'ENFOQUE HUMANO', acento: true },
//     { texto: 'Y ESTRATEGIA DUAL' },
//   ],
//   link: 'https://xpertpharma.com.mx/grupo-ferrer-mexico-crecimiento-sostenido-enfoque-humano-y-estrategia-dual-antonio-neri-flores-director-comercial-farma-y-adan-martinez-hernandez-director-de-specialty-care/',
//   boton: 'Ver Entrevista Ahora',
//   imagen: 'hero-executives.webp',
//
//   persona1: {
//     nombre: 'ADÁN MARTÍNEZ HERNÁNDEZ',
//     cargo: 'Director de Specialty Care',
//   },
//   persona2: {
//     nombre: 'ANTONIO NERI FLORES',
//     cargo: 'Director Comercial Farma',
//   },
// };
