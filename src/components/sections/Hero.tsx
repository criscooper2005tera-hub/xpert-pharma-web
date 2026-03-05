import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { AnimatedLogoBackground } from '../background/AnimatedLogoBackground';
import { PremiumBackground } from '../background/PremiumBackground';
import { heroConfig } from '../../data/hero.config';

export const Hero = () => {
    const {
        modo,
        empresa,
        tituloLineas,
        link,
        boton,
        imagen,
        fotoPosicion = 'izquierda',
        persona1,
        persona2,
    } = heroConfig;

    const isSinglePerson = modo === 'una-persona';
    const photoRight = isSinglePerson && fotoPosicion === 'derecha';
    const photoLeft = isSinglePerson && fotoPosicion === 'izquierda';
    // Vite maneja mejor la carpeta public si le damos el path literal crudo relativo a la raíz
    const imageSrc = `./heroes/${imagen}`;

    // Renderiza las líneas del título con soporte de acento dorado
    const renderTitulo = (className: string) => (
        <h1 className={className}>
            {tituloLineas.map((linea, i) => (
                <span key={i}>
                    {linea.acento
                        ? <span className="text-accent drop-shadow-[0_4px_12px_rgba(196,169,98,0.5)]">{linea.texto}</span>
                        : linea.texto}
                    {i < tituloLineas.length - 1 && <br />}
                </span>
            ))}
        </h1>
    );

    const ctaButton = (size: 'sm' | 'lg') => (
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mx-auto lg:mx-0">
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-accent via-accent to-accent-soft text-primary rounded-full font-bold uppercase tracking-wider hover:from-accent-soft hover:via-accent hover:to-accent transition-all duration-300 shadow-[0_8px_24px_rgba(196,169,98,0.4)] hover:shadow-[0_12px_32px_rgba(196,169,98,0.6)] hover:scale-105 ${size === 'lg' ? 'px-10 py-4 text-xs w-full sm:w-auto' : 'px-6 py-3 text-[10px] w-full sm:w-auto'}`}
            >
                <span>{boton}</span>
                <ArrowRight size={size === 'lg' ? 18 : 16} className="group-hover:translate-x-2 transition-transform" />
            </a>
            <button
                onClick={() => window.dispatchEvent(new Event('open-newsletter'))}
                className={`group inline-flex items-center justify-center gap-3 bg-transparent border-2 border-accent text-accent rounded-full font-bold uppercase tracking-wider hover:bg-accent hover:text-primary transition-all duration-300 hover:scale-105 ${size === 'lg' ? 'px-8 py-3.5 text-xs w-full sm:w-auto' : 'px-5 py-2.5 text-[10px] w-full sm:w-auto'}`}
            >
                <Mail size={size === 'lg' ? 18 : 16} />
                <span>Suscribirme</span>
            </button>
        </div>
    );

    return (
        <section className="relative w-full min-h-screen lg:h-screen bg-primary mt-20 lg:mt-24 overflow-hidden">

            {/* ── Fondos ── */}
            <PremiumBackground />
            <div className="absolute inset-0 z-0">
                <AnimatedLogoBackground
                    logoUrl="https://xpertpharma.com.mx/wp-content/uploads/Logo-XpertFarma-Final-img.webp"
                    count={25}
                />
            </div>
            <div className="hidden lg:block absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,11,29,0.8)_100%)]" />
            <div className="hidden lg:block absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px] animate-pulse" />
            <div className="hidden lg:block absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />

            {/* ════════════════════════════════════════
                MOBILE
            ════════════════════════════════════════ */}
            <div className="lg:hidden flex flex-col min-h-screen pt-28 relative z-30">

                {/* Imagen */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-shrink-0 px-4"
                >
                    <img
                        src={imageSrc}
                        alt={persona1?.nombre ?? 'Portada'}
                        className="w-full h-auto object-contain rounded-2xl"
                        loading="eager"
                        decoding="async"
                    />
                </motion.div>

                {/* Contenido */}
                <div className="flex-1 flex flex-col justify-end px-4 pb-16 pt-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="space-y-6 text-center"
                    >
                        <div className="space-y-3">
                            <p className="text-accent text-sm md:text-base uppercase tracking-[0.3em] font-bold drop-shadow-[0_2px_4px_rgba(196,169,98,0.6)]">
                                {empresa}
                            </p>
                            {renderTitulo('text-2xl md:text-3xl font-bold text-white leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]')}
                        </div>

                        {ctaButton('sm')}

                        {/* Persona(s) */}
                        <div className="space-y-4 pt-4">
                            {persona1 && (
                                <div className="space-y-1">
                                    <h3 className="text-accent text-base font-bold tracking-tight drop-shadow-[0_4px_8px_rgba(196,169,98,0.4)]">
                                        {persona1.nombre}
                                    </h3>
                                    <p className="text-white text-xs uppercase tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                        {persona1.cargo}
                                    </p>
                                </div>
                            )}
                            {!isSinglePerson && persona2 && (
                                <div className="space-y-1">
                                    <h3 className="text-accent text-base font-bold tracking-tight drop-shadow-[0_4px_8px_rgba(196,169,98,0.4)]">
                                        {persona2.nombre}
                                    </h3>
                                    <p className="text-white text-xs uppercase tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                        {persona2.cargo}
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* ════════════════════════════════════════
                DESKTOP
            ════════════════════════════════════════ */}

            {isSinglePerson ? (
                // ── Una persona: imagen + texto en flujo, centrados juntos ──
                <div className="hidden lg:flex items-start justify-center h-screen relative z-10">
                    {/* Imagen en flujo — se ordena antes o después según posición */}
                    {photoLeft && (
                        <motion.img
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            src={imageSrc}
                            alt={persona1?.nombre ?? 'Portada'}
                            className="h-full w-auto object-contain object-bottom self-end flex-shrink-0 drop-shadow-[0_0_40px_rgba(0,0,0,0.6)]"
                            loading="eager"
                            decoding="async"
                        />
                    )}

                    {/* Texto centrado */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="space-y-6 max-w-lg px-10 text-left self-center"
                    >
                        <div className="space-y-4">
                            <p className="text-accent text-xs uppercase tracking-[0.3em] font-bold drop-shadow-[0_2px_4px_rgba(196,169,98,0.6)]">
                                {empresa}
                            </p>
                            {renderTitulo('text-4xl xl:text-5xl font-bold text-white leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]')}
                        </div>

                        {ctaButton('lg')}

                        {persona1 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.7 }}
                                className="space-y-1 pt-2"
                            >
                                <h3 className="text-accent text-xl lg:text-2xl font-bold tracking-tight leading-tight drop-shadow-[0_4px_8px_rgba(196,169,98,0.4)]">
                                    {persona1.nombre}
                                </h3>
                                <p className="text-white text-sm uppercase tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                    {persona1.cargo}
                                </p>
                            </motion.div>
                        )}
                    </motion.div>

                    {photoRight && (
                        <motion.img
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            src={imageSrc}
                            alt={persona1?.nombre ?? 'Portada'}
                            className="h-full w-auto object-contain object-bottom self-end flex-shrink-0 drop-shadow-[0_0_40px_rgba(0,0,0,0.6)]"
                            loading="eager"
                            decoding="async"
                        />
                    )}
                </div>

            ) : (
                // ── Dos personas: imagen absoluta centrada, texto en grid ──
                <div className="hidden lg:flex items-end h-screen">
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto max-w-none">
                        <motion.img
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.3 }}
                            src={imageSrc}
                            alt="Portada"
                            className="h-full w-auto object-cover object-bottom"
                            loading="eager"
                            decoding="async"
                        />
                    </div>

                    <div className="relative z-20 w-full max-w-[1600px] mx-auto px-6 lg:px-16 pb-20 lg:pb-24">
                        <div className="grid grid-cols-3 gap-8 items-end">

                            {/* Persona 1 — izquierda */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="space-y-2 text-left"
                            >
                                <h3 className="text-accent text-xl lg:text-2xl font-bold tracking-tight leading-tight drop-shadow-[0_4px_8px_rgba(196,169,98,0.4)]">
                                    {persona1?.nombre}
                                </h3>
                                <p className="text-white text-sm uppercase tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                    {persona1?.cargo}
                                </p>
                            </motion.div>

                            {/* Centro — empresa + titulo + CTA */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.7 }}
                                className="space-y-6 text-center"
                            >
                                <div className="space-y-4">
                                    <p className="text-accent text-xs uppercase tracking-[0.3em] font-bold drop-shadow-[0_2px_4px_rgba(196,169,98,0.6)]">
                                        {empresa}
                                    </p>
                                    {renderTitulo('text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]')}
                                </div>
                                {ctaButton('lg')}
                            </motion.div>

                            {/* Persona 2 — derecha */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="space-y-2 text-right"
                            >
                                <h3 className="text-accent text-xl lg:text-2xl font-bold tracking-tight leading-tight drop-shadow-[0_4px_8px_rgba(196,169,98,0.4)]">
                                    {persona2?.nombre}
                                </h3>
                                <p className="text-white text-sm uppercase tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                    {persona2?.cargo}
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Badge Portada ── */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute top-4 left-4 md:top-8 md:left-8 bg-gradient-to-r from-accent to-accent-soft text-primary px-4 md:px-6 py-2 md:py-3 text-[10px] md:text-xs font-bold uppercase tracking-wider shadow-[0_4px_16px_rgba(196,169,98,0.3)] backdrop-blur-sm z-20"
            >
                Portada
            </motion.div>

            {/* ── Decorativos ── */}
            <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
            <div className="hidden lg:block absolute bottom-8 left-8 w-20 h-20 border-2 border-accent/30 rounded-2xl -rotate-12" />
            <div className="hidden lg:block absolute bottom-8 right-8 w-20 h-20 border-2 border-accent/30 rounded-2xl rotate-12" />
        </section>
    );
};
