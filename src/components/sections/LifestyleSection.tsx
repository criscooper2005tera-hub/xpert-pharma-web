import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Section } from '../layout/Section';
import { ArrowRight, Flame } from 'lucide-react';
import { fetchPostsByCategory, CATEGORY_IDS, stripHtml, getFeaturedImage } from '../../utils/wordpress';
import type { WPPost } from '../../utils/wordpress';

interface LifestyleItem {
    tag: string;
    post: WPPost;
}

export const LifestyleSection = () => {
    const [items, setItems] = useState<LifestyleItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadItems = async () => {
            try {
                const [vid, fuera, letra, galeno, masAlla] = await Promise.all([
                    fetchPostsByCategory(CATEGORY_IDS.DE_LA_VID_A_LA_COPA, 1),
                    fetchPostsByCategory(CATEGORY_IDS.FUERA_DEL_CONSULTORIO, 1),
                    fetchPostsByCategory(CATEGORY_IDS.AL_PIE_DE_LA_LETRA, 1),
                    fetchPostsByCategory(CATEGORY_IDS.GALENO_COTIDIANO, 1),
                    fetchPostsByCategory(CATEGORY_IDS.MAS_ALLA_DEL_FARMACO, 1)
                ]);

                const data: LifestyleItem[] = [];
                if (vid && vid[0]) data.push({ tag: "De la vid a la copa", post: vid[0] });
                if (fuera && fuera[0]) data.push({ tag: "Fuera del Consultorio", post: fuera[0] });
                if (masAlla && masAlla[0]) data.push({ tag: "Más allá del fármaco", post: masAlla[0] });
                if (letra && letra[0]) data.push({ tag: "Al pie de la letra", post: letra[0] });
                if (galeno && galeno[0]) data.push({ tag: "Galenocotidiano", post: galeno[0] });

                setItems(data);
            } catch (e) {
                console.error("LifestyleSection load error:", e);
            } finally {
                setLoading(false);
            }
        };
        loadItems();
    }, []);

    // Bento Grid Classes Layout
    const getGridClasses = (index: number) => {
        // Enforcing 16:9 Aspect Ratio on Image Container via internal div, 
        // THESE classes only control grid positioning.

        switch (index) {
            case 0: return "md:col-span-3"; // Big Left (50% width)
            case 1: return "md:col-span-3"; // Big Right (50% width)
            case 2: return "md:col-span-2"; // Small 1 (33% width)
            case 3: return "md:col-span-2"; // Small 2 (33% width)
            case 4: return "md:col-span-2"; // Small 3 (33% width)
            default: return "md:col-span-2";
        }
    };

    return (
        <Section className="relative bg-gradient-to-b from-primary via-[#001428] to-primary section-padding overflow-hidden" id="estilo-de-vida">
            {/* Animated background effects */}
            <div className="absolute inset-0">
                {/* Grid pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(196,169,98,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(196,169,98,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black_40%,transparent_100%)]" />

                {/* Floating particles */}
                <motion.div
                    animate={{
                        y: [0, -50, 0],
                        x: [0, 30, 0],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[140px]"
                />
                <motion.div
                    animate={{
                        y: [0, 50, 0],
                        x: [0, -30, 0],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-accent/15 rounded-full blur-[120px]"
                />
            </div>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative z-10 text-center mb-16"
            >
                <div className="flex items-center justify-center gap-3 mb-6">
                    <Flame className="text-accent" size={24} />
                    <span className="text-accent uppercase tracking-[0.5em] text-xs font-bold">Más allá de la medicina</span>
                    <Flame className="text-accent" size={24} />
                </div>
                <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-6">
                    Cultura <span className="text-accent">y</span><br />
                    <span className="text-accent italic">Estilo de vida</span>
                </h2>
                <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto">
                    Explora el lado humano de la medicina con contenido inspirador sobre cultura, bienestar y experiencias únicas.
                </p>
            </motion.div>

            {/* Bento Grid layout with Titles Outside */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-x-8 gap-y-16 relative z-10 max-w-7xl mx-auto">
                {(loading ? Array(5).fill(null) : items).map((item, index) => (
                    <motion.div
                        key={item?.post.id || index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`group ${getGridClasses(index)} flex flex-col h-auto`}
                    >
                        <a href={item?.post.link || "#"} target="_blank" rel="noopener noreferrer" className="block w-full">
                            {/* Image Container - Strictly 16:9 */}
                            <div className="relative w-full aspect-video overflow-hidden rounded-2xl shadow-xl border border-white/5 group-hover:shadow-accent/20 transition-all duration-500">
                                {/* Overlay gradient on hover */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 z-10" />

                                {/* Tag - Kept on image for "Magazine" look or move out? Moving out as per request for clean image */}
                                <div className="absolute top-4 left-4 z-20">
                                    <div className="bg-primary/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent border border-accent/20 rounded-md shadow-lg">
                                        {item ? item.tag : "Cargando..."}
                                    </div>
                                </div>

                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.7 }}
                                    src={item ? getFeaturedImage(item.post) : "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"}
                                    alt={item ? stripHtml(item.post.title.rendered) : "Cargando..."}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>

                            {/* Content Below Image - Premium Styling */}
                            <div className="pt-6 relative">
                                {/* Decorative Line */}
                                <div className="absolute top-0 left-0 w-12 h-px bg-accent/50 transition-all duration-500 group-hover:w-full" />

                                <h3 className={`font-serif font-medium text-white leading-[1.2] uppercase group-hover:text-accent transition-colors duration-300 ${index < 2 ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                                    {item ? stripHtml(item.post.title.rendered) : "Cargando contenido..."}
                                </h3>

                                <div className="mt-4 flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest group-hover:text-white transition-colors">
                                    <span>Leer Artículo</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </a>
                    </motion.div>
                ))}
            </div>

            {/* Bottom decorative element */}
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
                className="relative z-10 mt-20 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
            />
        </Section>
    );
};
