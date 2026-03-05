import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { fetchWithCache } from '../../utils/cache';

/* ─── Tipos ──────────────────────────────────────────────── */
interface WPPost {
    id: number;
    link: string;
    title: { rendered: string };
    date: string;
    _embedded?: {
        'wp:featuredmedia'?: Array<{
            source_url: string;
            media_details?: {
                sizes?: {
                    large?: { source_url: string };
                    medium?: { source_url: string };
                };
            };
        }>;
    };
}

interface Portada {
    id: number;
    url: string;
    titulo: string;
    imagen: string;
    fecha: string; // formateada
}

/* ─── Constantes ─────────────────────────────────────────── */
const WP_API =
    'https://xpertpharma.com.mx/wp-json/wp/v2/posts' +
    '?categories=58&_embed&per_page=12&orderby=date&order=desc' +
    '&_fields=id,title,link,date,_embedded,_links';

const FALLBACK_IMG =
    'https://xpertpharma.com.mx/wp-content/uploads/Logo-XpertFarma-Final-img.webp';

/* ─── Helper: formatear fecha ────────────────────────────── */
const MESES = [
    'ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN',
    'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC',
];
function formatFecha(dateStr: string) {
    const d = new Date(dateStr);
    return `${MESES[d.getMonth()]} ${d.getFullYear()}`;
}

/* ─── Skeleton card ──────────────────────────────────────── */
const SkeletonCard = () => (
    <div className="flex-shrink-0 w-[460px] flex gap-4 items-center
                    bg-white/[0.04] border border-white/10 rounded-xl p-4 animate-pulse">
        <div className="flex-shrink-0 w-28 h-[72px] rounded-lg bg-white/10" />
        <div className="flex-1 space-y-2">
            <div className="h-2 w-24 rounded bg-white/10" />
            <div className="h-3 w-full rounded bg-white/10" />
            <div className="h-3 w-3/4 rounded bg-white/10" />
        </div>
    </div>
);

/* ─── Componente principal ───────────────────────────────── */
export const PreviousCovers = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [portadas, setPortadas] = useState<Portada[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    /* Fetch desde WordPress REST API */
    useEffect(() => {
        const controller = new AbortController();

        const fetchPortadas = async () => {
            try {
                const data = await fetchWithCache<WPPost[]>(WP_API, false, { signal: controller.signal });

                const mapped: Portada[] = data.map((post) => {
                    const media = post._embedded?.['wp:featuredmedia']?.[0];
                    const imagen =
                        media?.media_details?.sizes?.large?.source_url ||
                        media?.media_details?.sizes?.medium?.source_url ||
                        media?.source_url ||
                        FALLBACK_IMG;

                    return {
                        id: post.id,
                        url: post.link,
                        titulo: post.title.rendered.replace(/&#8211;/g, '–').replace(/&amp;/g, '&'),
                        imagen,
                        fecha: formatFecha(post.date),
                    };
                });

                setPortadas(mapped);
            } catch (err) {
                if ((err as Error).name !== 'AbortError') {
                    console.error('[PreviousCovers] Error fetching WP API:', err);
                    setError(true);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchPortadas();
        return () => controller.abort();
    }, []);

    /* Scroll helpers */
    const scroll = (dir: 'left' | 'right') => {
        const el = scrollRef.current;
        if (!el) return;
        const cardW = 460 + 16; // card width + gap
        el.scrollBy({ left: dir === 'right' ? cardW * 3 : -cardW * 3, behavior: 'smooth' });
    };

    const onScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 8);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
    };

    /* Si hay error silencioso, no mostrar la sección */
    if (!loading && error && portadas.length === 0) return null;

    return (
        <section className="relative w-full bg-primary py-16 overflow-hidden">
            {/* Línea decorativa superior */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

            <div className="max-w-[1600px] mx-auto px-6 lg:px-16">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex items-end justify-between mb-8"
                >
                    <div>
                        <p className="text-accent text-xs uppercase tracking-[0.3em] font-bold mb-2">
                            Ediciones Anteriores
                        </p>
                        <h2 className="text-white text-2xl lg:text-3xl font-bold leading-tight">
                            Portadas <span className="text-accent">Destacadas</span>
                        </h2>
                    </div>

                    {/* Flechas */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => scroll('left')}
                            disabled={!canScrollLeft}
                            className="w-10 h-10 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                            aria-label="Anterior"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            disabled={!canScrollRight}
                            className="w-10 h-10 rounded-full border border-accent/30 flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                            aria-label="Siguiente"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </motion.div>

                {/* Carrusel */}
                <div
                    ref={scrollRef}
                    onScroll={onScroll}
                    className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {/* Skeleton mientras carga */}
                    {loading && Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}

                    {/* Cards reales */}
                    {!loading && portadas.map((p, i) => (
                        <motion.a
                            key={p.id}
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            whileHover={{ y: -3, transition: { duration: 0.2 } }}
                            className="group flex-shrink-0 w-[460px] flex gap-4 items-center
                                       bg-white/[0.04] border border-white/10 rounded-xl p-4
                                       hover:border-accent/40 hover:bg-white/[0.07]
                                       transition-all duration-300 cursor-pointer"
                        >
                            {/* Thumbnail */}
                            <div className="flex-shrink-0 w-28 h-[72px] rounded-lg overflow-hidden bg-white/10">
                                <img
                                    src={p.imagen}
                                    alt={p.titulo}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = FALLBACK_IMG;
                                    }}
                                />
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-accent/80 text-[10px] font-bold uppercase tracking-wider">
                                        {p.fecha}
                                    </span>
                                    <span className="text-white/30 text-[10px]">/</span>
                                    <span className="text-white/50 text-[10px] uppercase tracking-wider">
                                        Portada
                                    </span>
                                </div>
                                <h3 className="text-white text-sm font-bold leading-snug line-clamp-3 group-hover:text-accent transition-colors duration-200">
                                    {p.titulo}
                                </h3>
                            </div>

                            {/* Icono externo — aparece en hover */}
                            <ExternalLink
                                size={14}
                                className="flex-shrink-0 text-accent/0 group-hover:text-accent/70 transition-all duration-200 self-start mt-1"
                            />
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Línea decorativa inferior */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        </section>
    );
};
