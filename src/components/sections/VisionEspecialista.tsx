import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Section } from '../layout/Section';
import { ArrowRight } from 'lucide-react';
import { fetchPostsByCategory, CATEGORY_IDS, stripHtml, getFeaturedImage } from '../../utils/wordpress';
import type { WPPost } from '../../utils/wordpress';

export const VisionEspecialista = () => {
    const [post, setPost] = useState<WPPost | null>(null);

    useEffect(() => {
        const loadPost = async () => {
            try {
                const posts = await fetchPostsByCategory(CATEGORY_IDS.VISION_ESPECIALISTA, 1);
                if (posts && posts.length > 0) setPost(posts[0]);
            } catch (e) {
                console.error("VisionEspecialista load error:", e);
            }
        };
        loadPost();
    }, []);

    const image = post ? getFeaturedImage(post) : "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop";
    const title = post ? stripHtml(post.title.rendered) : "La Voz de los Expertos en Medicina";
    const excerpt = post ? stripHtml(post.excerpt.rendered) : "Análisis profundo sobre las tendencias que están transformando la práctica médica moderna.";

    return (
        <Section className="relative bg-gradient-to-b from-white via-pearlescent to-white dark:from-primary dark:via-primary/95 dark:to-primary section-padding overflow-hidden" id="vision-especialista">
            {/* Decorative background orbs */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="px-6 md:px-12 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-[1800px] mx-auto">

                    {/* Left Column: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div>
                            <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold block mb-6">
                                Visión del especialista
                            </span>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary dark:text-white leading-[1.1] mb-6">
                                {title}
                            </h2>
                        </div>

                        <p className="text-primary/70 dark:text-white/60 text-lg md:text-xl leading-relaxed">
                            {excerpt.substring(0, 250)}...
                        </p>

                        {/* CTA Button with premium styling */}
                        <motion.a
                            href={post?.link || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group inline-flex items-center gap-3 bg-gradient-to-r from-primary to-primary/90 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:from-accent hover:to-accent-soft hover:text-primary transition-all duration-300 shadow-lg hover:shadow-2xl"
                        >
                            <span>Leer Columna</span>
                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                        </motion.a>
                    </motion.div>

                    {/* Right Column: Premium Image Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative group"
                    >
                        {/* Main image container with premium effects */}
                        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent z-10 group-hover:from-primary/40 transition-all duration-500" />

                            {/* Image with subtle zoom */}
                            <img
                                src={image}
                                alt={title}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                loading="lazy"
                            />

                            {/* Accent border on hover */}
                            <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl z-20" />

                            {/* Floating category badge */}
                            <div className="absolute top-6 left-6 z-30">
                                <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                        Columna Especializada
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-accent/30 rounded-3xl rotate-6 opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10" />
                        <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                    </motion.div>
                </div>
            </div>

            {/* Bottom decorative line */}
            <div className="mt-20 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        </Section>
    );
};
