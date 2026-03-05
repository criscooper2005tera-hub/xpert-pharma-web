import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface NewsletterPopupProps {
    canShow?: boolean;
}

import logoSymbol from '../../assets/logo-symbol-v2.webp';

export const NewsletterPopup = ({ canShow = false }: NewsletterPopupProps) => {
    const [isVisible, setIsVisible] = useState(false);
    const [dontShowAgain, setDontShowAgain] = useState(false);

    useEffect(() => {
        // Only start logic if allowed (consent handled)
        if (!canShow) return;

        // Check if user has opted out
        const hasOptedOut = localStorage.getItem('xpert-newsletter-optout');
        if (hasOptedOut) return;

        // Show popup after 30 seconds
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 30000);

        const handleOpenExternal = () => setIsVisible(true);
        window.addEventListener('open-newsletter', handleOpenExternal);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('open-newsletter', handleOpenExternal);
        };
    }, [canShow]); // dependency on canShow

    useEffect(() => {
        if (!isVisible) return;

        // Dynamically load the Systeme.io script when popup is visible
        const container = document.getElementById('popup-xpertpharma-form-container-first-16240944');
        if (container && !container.querySelector('script')) {
            const script = document.createElement('script');
            script.id = 'popup-form-script-tag-first-16240944';
            script.src = 'https://xpertpharma.systeme.io/public/remote/page/25526909f16bf37e8b88b6516dfa6d47031bf419.js';
            script.async = true;
            script.defer = true;
            container.appendChild(script);
            container.style.display = 'block';
        }
    }, [isVisible]);

    const handleClose = () => {
        if (dontShowAgain) {
            localStorage.setItem('xpert-newsletter-optout', 'true');
        }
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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                        onClick={handleClose}
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="relative bg-white max-w-2xl w-full rounded-2xl shadow-2xl flex flex-col max-h-[90vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button - Sticky/Fixed relative to container */}
                            <div className="absolute top-4 right-4 z-20">
                                <button
                                    onClick={handleClose}
                                    className="p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 group shadow-sm"
                                >
                                    <X size={20} className="text-primary group-hover:rotate-90 transition-transform duration-300" />
                                </button>
                            </div>

                            {/* Scrollable Content */}
                            <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
                                {/* Header */}
                                <div className="text-center mb-8">
                                    <div className="inline-block mb-4">
                                        <img
                                            src={logoSymbol}
                                            alt="Xpert Pharma"
                                            className="h-16 mx-auto opacity-80"
                                        />
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-3">
                                        Únete al <span className="text-accent italic">Circle Xpert</span>
                                    </h2>
                                    <p className="text-primary/70 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                                        Recibe análisis exclusivos, entrevistas con líderes de la industria y las tendencias más relevantes del sector salud.
                                    </p>
                                </div>

                                {/* Systeme.io Form Container */}
                                <div
                                    id="popup-xpertpharma-form-container-first-16240944"
                                    className="xpertpharma-form-wrapper"
                                    style={{ display: 'none' }}
                                />

                                {/* Don't Show Again Checkbox */}
                                <div className="mt-6 pt-6 border-t border-primary/10">
                                    <label className="flex items-center justify-center gap-3 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            checked={dontShowAgain}
                                            onChange={(e) => setDontShowAgain(e.target.checked)}
                                            className="w-4 h-4 rounded border-2 border-primary/30 text-accent focus:ring-2 focus:ring-accent/20 cursor-pointer"
                                        />
                                        <span className="text-xs text-primary/50 group-hover:text-primary/70 transition-colors">
                                            No mostrar de nuevo
                                        </span>
                                    </label>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};
