import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { fetchPostsByCategory, CATEGORY_IDS, getFeaturedImage, stripHtml } from '../../utils/wordpress';
import type { WPPost } from '../../utils/wordpress';

export const AgendaBanner = () => {
    const [post, setPost] = useState<WPPost | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadAgenda = async () => {
            try {
                // Fetch solo 1 post de la categoría Agenda de Salud
                const posts = await fetchPostsByCategory(CATEGORY_IDS.AGENDA_SALUD, 1);
                if (posts && posts.length > 0) {
                    setPost(posts[0]);
                }
            } catch (error) {
                console.error("Error loading Agenda:", error);
            } finally {
                setLoading(false);
            }
        };

        loadAgenda();
    }, []);

    if (loading) {
        return (
            <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-12">
                <div className="h-48 w-full bg-primary/5 dark:bg-white/5 animate-pulse rounded-3xl" />
            </div>
        );
    }

    if (!post) return null; // No mostrar nada si no hay eventos

    return (
        <section className="w-full bg-[#f7f9fc] dark:bg-[#080d1a] relative py-8 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <motion.a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    whileHover="hover"
                    className="group block relative overflow-hidden rounded-3xl bg-white dark:bg-[#0a1120] border border-accent/20 dark:border-white/10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)]"
                >
                    <div className="flex flex-col md:flex-row items-stretch h-full">

                        {/* Indicador Izquierdo de Color */}
                        <div className="hidden md:block w-2 bg-gradient-to-b from-accent to-accent/50" />

                        {/* Contenido Textual */}
                        <div className="flex-1 p-6 md:p-8 lg:p-10 flex flex-col justify-center">

                            {/* Etiqueta Superior */}
                            <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-[0.2em] mb-4">
                                <Calendar size={14} className="text-accent" />
                                <span>Próximo Evento / Agenda de Salud</span>
                            </div>

                            {/* Título Principal */}
                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary dark:text-white leading-[1.2] mb-4 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                                {stripHtml(post.title.rendered)}
                            </h3>

                            {/* Extracto o Destino Falso (Iconos) */}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-primary/60 dark:text-white/60 text-sm font-light mb-6 md:mb-0">
                                <p className="line-clamp-2 md:line-clamp-1 flex-1">
                                    {stripHtml(post.excerpt.rendered)}
                                </p>
                            </div>

                        </div>

                        {/* Zona Derecha: Imagen Miniatura o Botón de Acción */}
                        <div className="md:w-1/3 lg:w-1/4 bg-primary/5 dark:bg-white/5 relative overflow-hidden shrink-0 flex items-center justify-center min-h-[160px] md:min-h-auto border-t md:border-t-0 md:border-l border-primary/10 dark:border-white/10">

                            {/* Imagen de Fondo Desenfoque (Opcional, si queremos que la imagen se vea) */}
                            <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700">
                                <img
                                    src={getFeaturedImage(post)}
                                    alt="Evento"
                                    className="w-full h-full object-cover blur-sm"
                                />
                                <div className="absolute inset-0 bg-primary/40 dark:bg-black/40 mix-blend-multiply" />
                            </div>

                            <motion.div
                                variants={{ hover: { x: 5, scale: 1.05 } }}
                                className="relative z-10 flex flex-col items-center justify-center text-center p-6"
                            >
                                <div className="w-14 h-14 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/40 flex items-center justify-center text-accent mb-3 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                                    <ArrowRight size={24} />
                                </div>
                                <span className="text-sm font-bold uppercase tracking-wider text-primary dark:text-white group-hover:text-accent transition-colors">
                                    Ver Detalles
                                </span>
                            </motion.div>
                        </div>

                    </div>

                    {/* Efecto de Luz Hover Flotante */}
                    <div className="absolute inset-0 point-events-none bg-gradient-to-r from-transparent via-accent/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                </motion.a>
            </div>
        </section>
    );
};
