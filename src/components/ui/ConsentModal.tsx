import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ConsentModalProps {
    onComplete: () => void;
}

import logoFull from '../../assets/logo-full.webp';

export const ConsentModal = ({ onComplete }: ConsentModalProps) => {

    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Check if consent has been given
        const consent = localStorage.getItem('xpert-pharma-consent');
        if (!consent) {
            // Slight delay for smooth entrance
            const timer = setTimeout(() => setIsOpen(true), 500);
            return () => clearTimeout(timer);
        } else {
            // Already consented, notify immediately to start other timers
            onComplete();
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('xpert-pharma-consent', 'accepted');
        setIsOpen(false);
        onComplete();
    };

    const handleDeny = () => {
        localStorage.setItem('xpert-pharma-consent', 'denied');
        setIsOpen(false);
        onComplete();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 flex items-center justify-center z-[101] p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white dark:bg-[#0a0a0a] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-white/10">
                                <img
                                    src={logoFull}
                                    className="h-12 w-auto object-contain dark:hidden"
                                    alt="Xpert Pharma"
                                />
                                <img
                                    src="https://xpertpharma.com.mx/wp-content/uploads/LOGO-XPERTPHARMA-BLANCO.webp"
                                    className="h-12 w-auto object-contain hidden dark:block"
                                    alt="Xpert Pharma"
                                />
                                <span className="text-lg font-medium text-primary dark:text-white ml-auto mr-4 hidden sm:block">
                                    Gestionar consentimiento
                                </span>
                                <button
                                    onClick={handleDeny}
                                    className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X size={20} className="text-primary dark:text-white" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6 md:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                                <h3 className="text-lg font-bold text-primary dark:text-white">
                                    Aviso Importante para Profesionales de la Salud y Uso de Cookies
                                </h3>

                                <div className="space-y-4 text-sm md:text-base text-gray-600 dark:text-white/80 leading-relaxed">
                                    <p>
                                        En Xpert Pharma, la información es <strong>exclusiva para especialistas de la salud</strong>.
                                        Al continuar, confirmas tu capacitación para interpretar y aplicar este contenido sobre
                                        medicamentos de forma responsable. Las autorizaciones de productos pueden variar por país.
                                        <a href="https://xpertpharma.com.mx/descargo-de-responsabilidad/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline ml-1">
                                            Descargo de Responsabilidad
                                        </a>
                                    </p>
                                    <p>
                                        Utilizamos <strong>cookies</strong> para mejorar tu experiencia. Al aceptarlas, permites el
                                        procesamiento de datos como tu navegación. Si no consientes, algunas funciones del
                                        sitio podrían verse afectadas.
                                    </p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="p-6 md:p-8 bg-gray-50 dark:bg-white/5 border-t border-gray-100 dark:border-white/10">
                                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                    <button
                                        onClick={handleAccept}
                                        className="flex-1 px-8 py-3 bg-[#C5A572] hover:bg-[#B39360] text-white font-medium rounded-lg transition-colors shadow-lg shadow-accent/20"
                                    >
                                        Aceptar
                                    </button>
                                    <button
                                        onClick={handleDeny}
                                        className="flex-1 px-8 py-3 bg-white dark:bg-transparent border border-gray-200 dark:border-white/20 text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 rounded-lg transition-colors"
                                    >
                                        Denegar
                                    </button>
                                </div>

                                {/* Footer Links */}
                                <div className="flex flex-wrap justify-center gap-4 text-xs text-center border-t border-gray-200 dark:border-white/10 pt-4 mt-4">
                                    <a href="https://xpertpharma.com.mx/politica-de-cookies/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                        Política de cookies
                                    </a>
                                    <a href="https://xpertpharma.com.mx/politica-de-privacidad/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                        Politica de Privacidad
                                    </a>
                                    <a href="https://xpertpharma.com.mx/aviso-legal/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                        Aviso Legal
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}

            {/* Floating Trigger Tab (Hidden when modal is open) */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ y: 'calc(100% - 10px)', opacity: 0.8 }}
                        whileHover={{ y: 0, opacity: 1 }}
                        animate={{ y: 'calc(100% - 10px)' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-0 right-8 z-40 bg-white border-t border-x border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] rounded-t-lg p-3 pb-4 flex items-center gap-2 px-6 cursor-pointer hover:bg-gray-50 group"
                    >
                        {/* Visible Tab Indicator (Top) */}
                        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-accent/50 rounded-full" />

                        <div className="flex flex-col items-center min-w-[200px] mt-2">
                            <span className="text-[10px] font-bold text-accent uppercase tracking-widest leading-none mb-1">Gestión de</span>
                            <span className="text-sm font-medium text-primary dark:text-white leading-none">Consentimiento</span>
                        </div>
                    </motion.button>
                )}
            </AnimatePresence>
        </AnimatePresence>
    );
};
