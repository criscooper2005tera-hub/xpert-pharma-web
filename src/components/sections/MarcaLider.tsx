import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { PremiumButton } from '../ui/PremiumButton';
import { fetchPostsByCategory, CATEGORY_IDS, getFeaturedImage, stripHtml } from '../../utils/wordpress';
import type { WPPost } from '../../utils/wordpress';

// Subcomponente individual para manejar el useScroll independientemente por tarjeta
interface MarcaLiderCardProps {
    post: WPPost;
    index: number;
    totalCards: number;
    containerProgress: any; // Scroll progress for the entire section
}

const MarcaLiderCard = ({ post, index, totalCards, containerProgress }: MarcaLiderCardProps) => {
    const isReverse = index % 2 !== 0; // Alternar izquierda-derecha
    const isPrimary = index === 0;     // Destacar la primera pauta

    // Calcular en qué punto del progreso GLOBAL comienza a solaparse la tarjeta SIGUIENTE.
    // La tarjeta i empieza a ser tapada cuando el contenedor global avanza.
    // Para simplificar al estar fijas, el scale se basa en el scroll del contenedor padre.

    // Punto de partida: Cuánto scroll se requiere para llegar a esta tarjeta
    const startRange = index / totalCards;
    // Punto donde la siguiente tarjeta empieza a empalmar
    const overlapRange = (index + 0.5) / totalCards;
    // Punto donde está totalmente enterrada
    const endRange = (index + 1) / totalCards;

    // Escala la tarjeta del 100% al 90% a medida que la oculta la siguiente
    const scale = useTransform(
        containerProgress,
        [startRange, overlapRange, endRange],
        [1, 0.98, 0.95]
    );

    // Opacidad de la cubierta tipo "sombra"
    const overlayOpacity = useTransform(
        containerProgress,
        [startRange, overlapRange, endRange],
        [0, 0, 0.4]
    );

    return (
        // El contenedor "sticky" mantiene esta capa fijada en la pantalla mientras sigues haciendo scroll.
        // `top-` se calcula dinámicamente para que la segunda pestaña quede un poco más abajo que la primera (efecto pila).
        <div
            className="sticky w-full px-0 sm:px-4 flex items-start justify-center pt-4 md:pt-8"
            style={{
                top: `calc(10vh + ${index * 4}vh)`,
                zIndex: index + 1,
                height: `calc(100vh - 10vh - ${index * 4}vh)`
            }}
        >
            {/* La tarjeta en sí (FULL WIDTH REAL). Redondez anulada excepto top en móvil. En LG, pierde redondez porque toca los bordes. */}
            <motion.div
                style={{ scale }}
                className={`group flex flex-col ${isReverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-stretch bg-white dark:bg-[#080d1a] border-t border-b ${isPrimary ? 'border-accent/40 dark:border-accent/40 shadow-[0_-10px_60px_-15px_rgba(196,169,98,0.2)]' : 'border-primary/10 dark:border-white/10 shadow-[0_-10px_60px_-15px_rgba(0,0,0,0.15)] dark:shadow-[0_-10px_60px_-15px_rgba(0,0,0,0.5)]'} w-full h-[80vh] sm:rounded-tl-[2rem] sm:rounded-tr-[2rem] rounded-none overflow-hidden origin-top relative`}
            >
                {/* Image Showcase Side (Conservando un Canvas Negro/Gris y centrando la Imagen) */}
                <div className="w-full lg:w-[60%] h-[40%] lg:h-full flex items-center justify-center overflow-hidden shrink-0 bg-gray-100 dark:bg-[#050811] relative px-0 md:px-8">
                    {/* Al alinear items-center y justificar-center con un div hijo, 
                        podemos aplicar aspect-video a la imagen pura limitando su máximo ancho/alto */}
                    <div className="relative w-full max-h-full flex items-center justify-center">
                        <motion.img
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            src={post ? getFeaturedImage(post) : "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&h=900&fit=crop"}
                            alt={post ? stripHtml(post.title.rendered) : "Premium Content"}
                            // Contain asegura que la imagen no se corte NUNCA y se muestre completa, rellenando con el fondo oscuro si sobra espacio vertical/horizontal
                            className="w-full h-auto max-h-full aspect-video object-contain lg:object-contain shadow-2xl"
                        />
                    </div>

                    {/* Gradients to blend edges */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 mix-blend-color transition-opacity duration-500" />

                    {/* Premium Badge for first item */}
                    {isPrimary && (
                        <div className="absolute top-6 left-6 z-20">
                            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl">
                                <Star className="text-accent fill-accent" size={14} />
                                <span className="text-white text-[10px] font-bold uppercase tracking-[0.2em] pt-0.5">Destacado Principal</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Content Side with generous negative space */}
                <div className="w-full lg:w-[45%] h-[60%] lg:h-full p-8 md:p-12 lg:p-16 xl:p-20 flex flex-col justify-center relative bg-white dark:bg-[#0d1526]">

                    {/* Subtitle / Category */}
                    <div className="flex items-center gap-3 text-accent text-xs font-bold uppercase tracking-[0.2em] mb-4 lg:mb-6">
                        <div className="w-8 h-[2px] bg-accent" />
                        Reportaje Especial
                    </div>

                    {/* Massive Title */}
                    <h3 className={`font-bold text-primary dark:text-white leading-[1.15] mb-4 lg:mb-6 group-hover:text-accent transition-colors duration-300 ${isPrimary ? 'text-2xl lg:text-4xl xl:text-5xl line-clamp-3' : 'text-xl lg:text-3xl xl:text-4xl line-clamp-2'}`}>
                        {post ? stripHtml(post.title.rendered) : "Cargando título..."}
                    </h3>

                    {/* Excerpt */}
                    <p className={`text-primary/60 dark:text-white/60 font-light leading-relaxed mb-6 lg:mb-10 ${isPrimary ? 'text-sm lg:text-xl line-clamp-3 lg:line-clamp-4' : 'text-sm lg:text-lg line-clamp-2 lg:line-clamp-3'}`}>
                        {post ? stripHtml(post.excerpt.rendered) : "Un espacio exclusivo para las organizaciones transformando la industria a través de la investigación y desarrollo de nuevas propuestas terapéuticas."}
                    </p>

                    {/* Animated Action Link */}
                    <a href={post?.link || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 mt-auto w-fit group/btn cursor-pointer">
                        <div className="p-4 rounded-full bg-primary/5 dark:bg-white/5 text-primary dark:text-white group-hover/btn:bg-accent group-hover/btn:text-primary transition-colors duration-500 shadow-sm relative z-10">
                            <ArrowRight size={20} className="transform group-hover/btn:translate-x-1 group-hover/btn:scale-110 transition-transform duration-300" />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary dark:text-white group-hover/btn:text-accent transition-colors duration-300 relative z-10">
                            Leer Reportaje
                        </span>

                        {/* Hidden link block across whole card content */}
                        <span className="absolute inset-0 z-0"></span>
                    </a>

                    {/* Decorative Numbering */}
                    <div className="absolute right-8 top-12 text-[6rem] lg:text-[10rem] font-black text-primary/[0.03] dark:text-white/[0.03] select-none pointer-events-none leading-none italic font-serif z-0">
                        0{index + 1}
                    </div>
                </div>

                {/* Oscurecedor cuando queda enterrada */}
                <motion.div
                    style={{ opacity: overlayOpacity }}
                    className="absolute inset-0 bg-black pointer-events-none z-30 transition-opacity"
                />
            </motion.div>
        </div>
    );
};


export const MarcaLider = () => {
    const [posts, setPosts] = useState<WPPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPosts = async () => {
            try {
                const fetchedPosts = await fetchPostsByCategory(CATEGORY_IDS.MARCA_LIDER, 3);
                setPosts(fetchedPosts);
            } catch (e) {
                console.error("MarcaLider load error:", e);
            } finally {
                setLoading(false);
            }
        };
        loadPosts();
    }, []);

    // Scroll progress handler for the entire section. 
    // This allows us to sync the card scaling effect with how far down the user has scrolled this whole container.
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    return (
        // Usamos una etiqueta semántica nativa <section> para escapar del contenedor `max-w-7xl` 
        // y permitir un verdadero borde-a-borde (`w-full`) sin el temido "aire".
        <section className="relative bg-[#f7f9fc] dark:bg-[#080d1a] overflow-visible pt-0 px-0 md:px-0 w-full" id="marca-lider">
            {/* Contenedor extra alto para forzar scroll. */}
            <div ref={sectionRef} className="relative w-full pb-[10vh]" style={{ height: '350vh' }}>

                {/* Elegant Background Glows (Fixed to not scroll) */}
                <div className="absolute inset-0 opacity-40 pointer-events-none">
                    <div className="fixed top-0 right-[-10%] w-[50%] h-[50%] bg-[radial-gradient(ellipse_at_center,rgba(196,169,98,0.1)_0%,transparent_70%)] blur-3xl z-0" />
                    <div className="fixed bottom-1/4 left-[-10%] w-[50%] h-[50%] bg-[radial-gradient(ellipse_at_center,rgba(0,11,29,0.05)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(196,169,98,0.05)_0%,transparent_70%)] blur-3xl z-0" />
                </div>

                {/* Header Section (Relative) - Retirado el position sticky para evitar colisión vertical */}
                <div className="relative z-20 w-full pt-20 md:pt-32 px-4 md:px-12 xl:px-24 mb-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-primary/10 dark:border-white/10 pb-8 relative z-50">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="max-w-4xl"
                        >
                            <div className="flex items-center gap-3 mb-4 lg:mb-6">
                                <div className="p-2 bg-accent/10 rounded-full">
                                    <Sparkles className="text-accent" size={16} />
                                </div>
                                <span className="text-accent uppercase tracking-[0.4em] text-xs font-bold">Contenido Exclusivo</span>
                            </div>
                            <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-bold text-primary dark:text-white leading-[1] tracking-tight mb-4 lg:mb-8">
                                MARCA <span className="font-serif italic text-accent font-light">LÍDER</span>
                            </h2>
                            <p className="text-primary/70 dark:text-white/70 text-lg md:text-2xl font-light leading-relaxed max-w-3xl">
                                Reportajes exclusivos sobre las empresas que están marcando el paso en la innovación, calidad y desarrollo farmacéutico.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex-shrink-0"
                        >
                            <PremiumButton href="https://xpertpharma.com.mx/category/marca-lider/">
                                Ver Directorio Marca Líder
                            </PremiumButton>
                        </motion.div>
                    </div>
                </div>

                {/* The Sticky Scroll Deck */}
                <div className="relative w-full pb-4">
                    {loading ? (
                        <div className="h-[100vh] flex flex-col items-center gap-8 justify-center mt-20 p-4">
                            <div className="animate-pulse w-full max-w-[1700px] h-full max-h-[700px] bg-white/50 dark:bg-white/5 rounded-[2.5rem]" />
                        </div>
                    ) : (
                        posts.map((post, index) => (
                            <MarcaLiderCard
                                key={post?.id || index}
                                post={post}
                                index={index}
                                totalCards={posts.length}
                                containerProgress={scrollYProgress}
                            />
                        ))
                    )}
                </div>
            </div>

            {/* Bottom margin transition */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
            <div className="h-32 bg-[#f7f9fc] dark:bg-[#080d1a]" />
        </section>
    );
};
