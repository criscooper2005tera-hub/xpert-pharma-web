import { fetchWithCache } from './cache';

const BASE_URL = 'https://xpertpharma.com.mx/wp-json/wp/v2';

export interface WPPost {
    id: number;
    title: { rendered: string };
    excerpt: { rendered: string };
    link: string;
    date: string;
    _embedded?: {
        'wp:featuredmedia'?: Array<{
            source_url: string;
            alt_text: string;
        }>;
        author?: Array<{
            name: string;
        }>;
    };
}

export const CATEGORY_IDS = {
    PORTADA: 58,
    MARCA_LIDER: 5,
    AULA_MEDICA: 3,
    COLABORACION_EXPERTO: 6,
    PANORAMA_MEDICO: 213,
    VISION_ESPECIALISTA: 2835,
    AGENDA_SALUD: 50,
    AL_PIE_DE_LA_LETRA: 52,
    DE_LA_VID_A_LA_COPA: 59,
    FUERA_DEL_CONSULTORIO: 7,
    GALENO_COTIDIANO: 53,
    MAS_ALLA_DEL_FARMACO: 1,
    NUMERALIA: 4,
    TECNOPILDORAS: 51,
};

export async function fetchPostsByCategory(categoryId: number, perPage: number = 3): Promise<WPPost[]> {
    try {
        const url = `${BASE_URL}/posts?categories=${categoryId}&per_page=${perPage}&_embed=1`;
        return await fetchWithCache<WPPost[]>(url);
    } catch (error) {
        console.error(`Error fetching posts for category ${categoryId}:`, error);
        return [];
    }
}

export function getFeaturedImage(post: WPPost): string {
    const media = post._embedded?.['wp:featuredmedia']?.[0];
    return media?.source_url || 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=2000&auto=format&fit=crop';
}

export function getAuthorName(post: WPPost): string {
    return post._embedded?.author?.[0]?.name || 'Redacción Xpert';
}

export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function stripHtml(html: string): string {
    if (!html) return '';
    // Regex alternative to avoid document dependency at top level or SSR
    const strippedText = html.replace(/<[^>]*>?/gm, '').replace(/&nbsp;/g, ' ').replace(/&#8230;/g, '...');

    // Forzar mayúsculas iniciales y minúsculas en el resto (Sentence Case)
    // Se limpia el texto de espacios excesivos, se vuelve todo a minúsculas, y se capitaliza la primera letra.
    if (strippedText) {
        // En caso de que haya texto, lo procesamos.
        // lowercase everything first
        const lowercaseText = strippedText.trim().toLowerCase();
        // Capitalize the first letter
        return lowercaseText.charAt(0).toUpperCase() + lowercaseText.slice(1);
    }

    return strippedText;
}
