import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ContactForm } from '../forms/ContactForm';
import logoSymbol from '../../assets/logo-symbol-v2.webp';

export const ContactModal = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleOpenExternal = (e: Event) => {
            e.preventDefault();
            setIsVisible(true);
        };

        window.addEventListener('open-contact', handleOpenExternal);

        return () => {
            window.removeEventListener('open-contact', handleOpenExternal);
        };
    }, []);

    const handleClose = () => {
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 bg-[#000B1D]/90 backdrop-blur-md z-[100]"
                        onClick={handleClose}
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="relative bg-primary border border-white/10 w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col my-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Decoración del borde dorado pseudo */}
                            <div className="absolute -inset-[1px] bg-gradient-to-b from-accent/30 to-transparent rounded-3xl -z-10 blur-[2px]" />

                            {/* Close Button */}
                            <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
                                <button
                                    onClick={handleClose}
                                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group shadow-sm"
                                >
                                    <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
                                {/* Columna Izquierda: Branding (Solo Desktop) */}
                                <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-b from-white/5 to-transparent p-12 flex-col justify-between rounded-l-3xl border-r border-white/5">
                                    <div>
                                        <img src={logoSymbol} alt="Xpert Pharma" className="h-12 mb-8 opacity-80" />
                                        <h2 className="text-3xl font-bold text-white leading-tight mb-4">
                                            Estamos aquí para <span className="text-accent italic font-serif">ayudarte.</span>
                                        </h2>
                                        <p className="text-white/60 text-sm leading-relaxed">
                                            Completa este breve formulario y el departamento adecuado se pondrá en contacto contigo en un plazo menor a 24 horas.
                                        </p>
                                    </div>
                                    <div className="space-y-2 text-xs font-serif tracking-widest text-white/40 uppercase">
                                        <p>Desde México</p>
                                        <p className="text-white/60">contacto@xpertpharma.com.mx</p>
                                        <p className="text-white/60">55 8871 90 85</p>
                                    </div>
                                </div>

                                {/* Columna Derecha: Formulario */}
                                <div className="lg:col-span-3 p-6 sm:p-8 md:p-10 max-h-[85vh] overflow-y-auto custom-scrollbar rounded-r-3xl">
                                    <div className="lg:hidden mb-8 text-center">
                                        <img src={logoSymbol} alt="Xpert Pharma" className="h-10 mx-auto mb-4 opacity-80" />
                                        <h2 className="text-2xl font-bold text-white mb-2">Contacto</h2>
                                    </div>
                                    <ContactForm onSuccess={handleClose} />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};
