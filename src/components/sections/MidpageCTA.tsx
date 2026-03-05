import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

export const MidpageCTA = () => {
    return (
        <section className="relative py-16 overflow-hidden bg-primary border-y border-white/5">
            {/* Background Aesthetics */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute top-1/2 left-1/4 w-[40rem] h-[10rem] bg-accent rounded-[100%] blur-[100px] -translate-y-1/2" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
                >
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                            Lleva el conocimiento médico <span className="text-accent italic font-serif">a tu buzón.</span>
                        </h3>
                        <p className="text-sm md:text-base text-white/60 max-w-2xl">
                            Únete a cientos de profesionales y ejecutivos del sector salud que reciben nuestra selección de artículos y avances médicos semanales.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
                        <button
                            onClick={() => window.dispatchEvent(new Event('open-newsletter'))}
                            className="bg-accent text-primary font-bold uppercase tracking-widest text-sm px-8 py-4 rounded-xl hover:bg-white transition-colors duration-300 shadow-xl shadow-accent/20 flex items-center justify-center gap-2 group w-full sm:w-auto"
                        >
                            <Mail size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                            <span>Suscribirme Hoy</span>
                        </button>
                        <a
                            href="https://xpertpharma.com.mx/contacto/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-transparent border border-white/20 text-white font-bold uppercase tracking-widest text-sm px-8 py-4 rounded-xl hover:border-accent hover:text-accent transition-colors duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
                        >
                            <span>Contacto</span>
                            <ArrowRight size={18} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
