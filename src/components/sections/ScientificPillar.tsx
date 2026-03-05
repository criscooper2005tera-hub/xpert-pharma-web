import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../layout/Section';
import { ArrowRight } from 'lucide-react';
import { fetchPostsByCategory, CATEGORY_IDS, stripHtml, getFeaturedImage } from '../../utils/wordpress';
import type { WPPost } from '../../utils/wordpress';

interface PillarItem {
    category: string;
    post: WPPost;
}

export const ScientificPillar = () => {
    const [articles, setArticles] = useState<PillarItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
        const loadArticles = async () => {
            try {
                const [aula, colaboracion, panorama, masAlla] = await Promise.all([
                    fetchPostsByCategory(CATEGORY_IDS.AULA_MEDICA, 1),
                    fetchPostsByCategory(CATEGORY_IDS.COLABORACION_EXPERTO, 1),
                    fetchPostsByCategory(CATEGORY_IDS.PANORAMA_MEDICO, 1),
                    fetchPostsByCategory(CATEGORY_IDS.MAS_ALLA_DEL_FARMACO, 1)
                ]);

                const data: PillarItem[] = [];
                if (aula && aula[0]) data.push({ category: "Aula Médica", post: aula[0] });
                if (colaboracion && colaboracion[0]) data.push({ category: "Colaboración del Experto", post: colaboracion[0] });
                if (panorama && panorama[0]) data.push({ category: "Panorama Médico", post: panorama[0] });
                if (masAlla && masAlla[0]) data.push({ category: "Más allá del farmaco", post: masAlla[0] });

                setArticles(data);
            } catch (e) {
                console.error("ScientificPillar load error:", e);
            } finally {
                setLoading(false);
            }
        };
        loadArticles();
    }, []);

    return (
        <Section className="relative py-16 lg:py-20 overflow-hidden bg-primary" id="actualidad-cientifica">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-50 dark:opacity-40"
                >
                    <source src="https://d2pas86kykpvmq.cloudfront.net/landings/particles/videos/looped.mp4" type="video/mp4" />
                </video>
                {/* Theme Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-pearlescent/90 via-white/80 to-white/95 dark:from-primary/95 dark:via-primary/80 dark:to-primary/95" />
            </div>

            <div className="relative z-10 px-6 md:px-12 lg:px-16">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-20 max-w-[1600px] mx-auto"
                >
                    <span className="text-accent uppercase tracking-[0.5em] text-xs font-bold block mb-4">Actualidad Académica</span>
                    <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-primary dark:text-white leading-[0.95]">
                        Ciencia<span className="text-accent">.</span>
                    </h2>
                    <p className="text-primary/60 dark:text-white/60 text-lg mt-6">
                        Descubre las publicaciones médicas más relevantes y actualizadas
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mt-6" />
                </motion.div>

                {/* Vertical Services List */}
                <div className="space-y-0">
                    {(loading ? Array(4).fill(null) : articles).map((item, index) => {
                        const image = item ? getFeaturedImage(item.post) : "https://images.unsplash.com/photo-1576086213369-97a306dca664?q=80&w=800&auto=format&fit=crop";
                        const title = item ? stripHtml(item.post.title.rendered).toUpperCase() : "CARGANDO TÍTULO...";
                        const excerpt = item ? stripHtml(item.post.excerpt.rendered) : "Obteniendo el resumen del análisis médico más reciente...";
                        const category = item ? item.category : "Cargando...";

                        return (
                            <motion.div
                                key={item?.post.id || index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                className="relative border-t border-primary/10 dark:border-white/10 last:border-b"
                            >
                                <a
                                    href={item?.post.link || "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="grid grid-cols-1 md:grid-cols-11 gap-6 py-12 lg:py-16 items-center group cursor-pointer"
                                >
                                    {/* Title & Category */}
                                    <div className="md:col-span-6 space-y-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                            <span className="text-xs uppercase tracking-[0.3em] text-primary/60 dark:text-white/60 font-bold">
                                                {category}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-primary dark:text-white leading-tight group-hover:text-accent transition-colors duration-300">
                                            {title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <div className="md:col-span-4">
                                        <p className="text-primary/70 dark:text-white/60 text-base md:text-lg leading-relaxed line-clamp-2">
                                            {excerpt}
                                        </p>
                                    </div>

                                    {/* Arrow */}
                                    <div className="md:col-span-1 flex justify-end">
                                        <motion.div
                                            animate={{ x: hoveredIndex === index ? 10 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <ArrowRight className="text-accent" size={24} />
                                        </motion.div>
                                    </div>
                                </a>

                                {/* Floating Image on Hover */}
                                <AnimatePresence>
                                    {hoveredIndex === index && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                            exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
                                            transition={{ duration: 0.4, ease: "easeOut" }}
                                            className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none z-50"
                                            style={{
                                                right: '-200px',
                                            }}
                                        >
                                            <div className="relative w-[400px] aspect-video rounded-2xl overflow-hidden shadow-2xl transform rotate-3">
                                                <img
                                                    src={image}
                                                    alt={title}
                                                    className="w-full h-full object-cover"
                                                    loading="lazy"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
};
