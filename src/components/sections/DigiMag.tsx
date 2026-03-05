import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { Magazine3D } from '../ui/Magazine3D';

/* ─── Tipos ──────────────────────────────────────────────── */
interface UltimaEdicion {
    titulo: string;
    url: string;
    imagen: string;
    fecha: string;
}

const REVISTA_URL = 'https://xpertpharma.com.mx/revista-digital/';

/* ─── Componente ─────────────────────────────────────────── */
export const DigiMag = () => {
    // Opción 1: El usuario solicitará recompilar el código al cambiar de Portada.
    // Esto previene los bloqueos de Caché de Hostinger o los errores CORS del Localhost.
    const data: UltimaEdicion = {
        titulo: 'REVISTA XPERT PHARMA ENERO – FEBRERO 2026',
        url: 'https://xpertpharma.com.mx/revista-digital/',
        // -------------------------------------------------------------
        // INSTRUCCIÓN PARA MAURICIO: 
        // Cambia ESTA URL de abajo por el link de tu nueva portada
        // -------------------------------------------------------------
        imagen: 'https://xpertpharma.com.mx/wp-content/uploads/Revista-Xpert-Pharma-ENERO-FEBRERO-2026-ANTONIO-NERI-FLORES-Director-Comercial-Farma-ADAN-MARTINEZ-HERNANDEZ-Director-de-Specialty-Care-Grupo-Ferrer-Mexico--scaled.webp',
        fecha: 'ENE – FEB 2026',
    };

    return (
        <section className="relative w-full bg-white dark:bg-primary overflow-hidden py-24 lg:py-32">

            {/* Background decoration - Ambient glows */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(180,159,93,0.05),transparent_50%)]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen" />
            </div>

            <div className="relative max-w-[1400px] mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                    {/* ── Lado izquierdo: texto ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col gap-8"
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-primary/10 dark:border-white/10 bg-primary/5 dark:bg-white/5 backdrop-blur-md w-fit">
                            <div className="w-2 h-2 rounded-full @bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"
                                style={{ backgroundColor: '#22c55e' }} />
                            <span className="text-primary dark:text-white text-[10px] lg:text-xs font-black tracking-[0.3em] uppercase">
                                ÚLTIMA EDICIÓN
                            </span>
                        </div>

                        {/* Año grande */}
                        <div>
                            <h2 className="text-primary dark:text-white font-serif font-black leading-none selection:bg-accent/30"
                                style={{ fontSize: 'clamp(5rem, 12vw, 9rem)' }}>
                                20<span className="text-accent underline decoration-accent/20 underline-offset-[10px]">26</span>
                            </h2>
                            <p className="text-primary/80 dark:text-gray-300 text-xl lg:text-3xl font-bold mt-6 leading-tight max-w-lg border-l-4 border-accent pl-6">
                                La vanguardia de la industria farmacéutica en tus manos. <br />
                                <span className="text-accent">INNOVACIÓN Y SALUD.</span>
                            </p>
                        </div>

                        {/* Descripción extra */}
                        {data && (
                            <div className="space-y-4">
                                <p className="text-primary/60 dark:text-white/40 text-sm lg:text-base max-w-md leading-relaxed">
                                    Explora nuestra edición digital interactiva con entrevistas exclusivas y los avances médicos más relevantes del año.
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="h-px w-8 bg-accent" />
                                    <p className="text-accent text-[11px] lg:text-sm font-black uppercase tracking-[0.2em]">
                                        {data.fecha}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            <motion.a
                                href={REVISTA_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-3 bg-primary dark:bg-accent text-white dark:text-primary px-8 py-4 rounded-full
                                           font-black text-xs lg:text-sm uppercase tracking-widest shadow-xl shadow-black/10 dark:shadow-accent/20
                                           hover:bg-primary/90 dark:hover:bg-accent/90 transition-all duration-300"
                            >
                                < BookOpen size={18} />
                                Leer Revista Digital
                            </motion.a>

                            {data && (
                                <motion.a
                                    href={data.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-3 border-2 border-primary/20 dark:border-white/20
                                               text-primary dark:text-white px-8 py-4 rounded-full
                                               font-black text-xs lg:text-sm uppercase tracking-widest
                                               hover:border-accent hover:text-accent transition-all duration-300 backdrop-blur-sm"
                                >
                                    Ver Entrevista
                                    <ArrowRight size={16} />
                                </motion.a>
                            )}
                        </div>
                    </motion.div>

                    {/* ── Lado derecho: portada de revista 3D ── */}
                    <div className="flex flex-col items-center justify-center relative pt-12 lg:pt-0">
                        {/* Glow Behind Magazine */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[400px] bg-accent/25 blur-[100px] rounded-full animate-pulse duration-[5000ms] pointer-events-none" />

                        <div className="relative group perspective-[2000px]">
                            {data ? (
                                <Magazine3D
                                    image={data.imagen}
                                    title={data.titulo}
                                    subtitle={data.fecha}
                                    color="#B49F5D"
                                    className="scale-100 lg:scale-[1.3] origin-bottom drop-shadow-[0_50px_80px_rgba(0,0,0,0.3)] dark:drop-shadow-[0_50px_80px_rgba(0,0,0,0.6)]"
                                    onClick={() => window.open(REVISTA_URL, '_blank')}
                                />
                            ) : (
                                <div className="w-[280px] h-[370px] bg-primary/5 dark:bg-white/5 animate-pulse rounded-xl flex items-center justify-center">
                                    <Sparkles className="text-accent/20 w-12 h-12" />
                                </div>
                            )}

                            {/* Label: Vista Principal */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                                className="mt-16 lg:mt-28 text-center"
                            >
                                <div className="h-px w-12 bg-accent/40 mx-auto mb-3" />
                                <p className="text-primary/40 dark:text-white/40 text-[10px] lg:text-xs font-black tracking-[0.4em] uppercase">
                                    Vista Principal
                                </p>
                            </motion.div>
                        </div>

                        {/* Shelf / Estante decorativo */}
                        <div className="absolute bottom-[-10px] lg:bottom-[-20px] w-full max-w-[400px] h-[2px] bg-gradient-to-r from-transparent via-primary/20 dark:via-white/20 to-transparent shadow-[0_20px_50px_rgba(0,0,0,0.2)] -z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
};
