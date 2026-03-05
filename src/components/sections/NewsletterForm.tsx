import { useEffect } from 'react';
import { motion } from 'framer-motion';

export const NewsletterForm = () => {
    useEffect(() => {
        // Dynamically load the Systeme.io script
        const container = document.getElementById('xpertpharma-form-container-first-16240944');
        if (container && !container.querySelector('script')) {
            const script = document.createElement('script');
            script.id = 'form-script-tag-first-16240944';
            script.src = 'https://xpertpharma.systeme.io/public/remote/page/25526909f16bf37e8b88b6516dfa6d47031bf419.js';
            script.async = true;
            script.defer = true;
            container.appendChild(script);

            // Show container after script is added
            container.style.display = 'block';
        }
    }, []);

    return (
        <section className="relative py-16 overflow-hidden bg-primary border-y border-white/5" id="newsletter">
            {/* Background Aesthetics */}
            <div className="absolute inset-0 z-0 opacity-20 hidden md:block">
                <div className="absolute top-1/2 right-1/4 w-[40rem] h-[10rem] bg-accent rounded-[100%] blur-[100px] -translate-y-1/2" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-5 items-center gap-8 md:gap-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
                >
                    <div className="md:col-span-2 text-center md:text-left">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                            SUSCRÍBETE A NUESTRO <span className="text-accent italic font-serif">NEWSLETTER</span>
                        </h2>
                        <p className="text-sm md:text-base text-white/60 max-w-xl">
                            Reciba semanalmente los artículos más influyentes y análisis exclusivos directo en su bandeja de entrada.
                        </p>
                    </div>

                    {/* Systeme.io Form Container (Right Side - 60%) */}
                    <div className="md:col-span-3 w-full bg-transparent rounded-xl overflow-hidden relative min-h-[150px] flex items-center justify-center">
                        <div
                            id="xpertpharma-form-container-first-16240944"
                            className="xpertpharma-form-wrapper w-full h-full flex justify-center md:justify-end"
                            style={{ display: 'none' }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
