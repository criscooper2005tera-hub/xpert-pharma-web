import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PremiumButton } from '../ui/PremiumButton';
import { Menu, X, Sun, Moon, Mail, Phone, Instagram, Linkedin } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useTheme } from '../../contexts/ThemeContext';

import logoFullLight from '../../assets/logo-full.webp';
import logoMini from '../../assets/logo-symbol-v2.webp';
import logoMiniDark from '../../assets/logo-symbol-dark.webp';
import logoPharmaGold from '../../assets/logo-pharma-gold.webp';

const logoScreensaver = logoPharmaGold;
// const logoSymbol = logoMini; // Unused currently

const logoFullDark = 'https://xpertpharma.com.mx/wp-content/uploads/LOGO-XPERTPHARMA-BLANCO.webp';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState(new Date());
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY > 50;
            setIsScrolled(scrolled);

            // Calculate scroll progress
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = (window.scrollY / windowHeight) * 100;
            setScrollProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper to determine which logo to show
    const getLogoSrc = () => {
        if (isScrolled || isMenuOpen) {
            return theme === 'dark' ? logoMiniDark : logoMini;
        }
        return theme === 'dark' ? logoFullDark : logoFullLight;
    };

    const categories = [
        {
            name: 'Académicas',
            links: [
                { name: 'Aula Médica', href: 'https://xpertpharma.com.mx/category/aula-medica/' },
                { name: 'Colaboración del Experto', href: 'https://xpertpharma.com.mx/category/colaboracion-del-experto/' },
                { name: 'Panorama Médico', href: 'https://xpertpharma.com.mx/category/panorama-medico/' },
            ]
        },
        {
            name: 'Especialidad',
            links: [
                { name: 'Portada', href: 'https://xpertpharma.com.mx/category/portada/' },
                { name: 'Marca Líder', href: 'https://xpertpharma.com.mx/category/marca-lider/' },
                { name: 'Visión Del Especialista', href: 'https://xpertpharma.com.mx/category/vision-del-especialista/' },
            ]
        },
        {
            name: 'Estilo de Vida',
            links: [
                { name: 'De la vid a la copa', href: 'https://xpertpharma.com.mx/category/de-la-vid-a-la-copa/' },
                { name: 'Fuera del Consultorio', href: 'https://xpertpharma.com.mx/category/fuera-del-consultorio/' },
                { name: 'Al pie de la letra', href: 'https://xpertpharma.com.mx/category/al-pie-de-la-letra/' },
                { name: 'Galenocotidiano', href: 'https://xpertpharma.com.mx/category/galenocotidiano/' },
                { name: 'Más allá del farmaco', href: 'https://xpertpharma.com.mx/category/mas-alla-del-farmaco/' },
            ]
        },
        {
            name: 'Vanguardia Digital',
            links: [
                { name: 'Numeralia', href: 'https://xpertpharma.com.mx/category/numeralia/' },
                { name: 'Tecnopíldoras', href: 'https://xpertpharma.com.mx/category/tecnopildoras/' },
                { name: 'Agenda de Salud', href: 'https://xpertpharma.com.mx/category/agenda-de-salud/' },
            ]
        },
    ];

    return (
        <>
            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent-soft to-accent z-[60] origin-left"
                style={{ scaleX: scrollProgress / 100 }}
            />

            {/* Main Navbar */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled
                        ? "bg-white/70 dark:bg-primary/70 backdrop-blur-xl shadow-lg"
                        : "bg-white/60 dark:bg-primary/60 backdrop-blur-lg"
                )}
                style={{
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                }}
            >
                <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-16">
                    {/* Single Level Navigation */}
                    <div className="flex items-center justify-between py-3 md:py-4">

                        {/* LEFT: Logo + Contact Info */}
                        <div className="flex items-center gap-6 xl:gap-8">
                            {/* Logo */}
                            <a href="/" className="flex items-center shrink-0">
                                <img
                                    src={getLogoSrc()}
                                    alt="Xpert Pharma"
                                    className={cn(
                                        "transition-all duration-300",
                                        (isScrolled || isMenuOpen) ? "h-8 md:h-10" : "h-10 md:h-12"
                                    )}
                                />
                            </a>

                            {/* Contact Info (Desktop Only) */}
                            <div className="hidden lg:flex items-center gap-6 text-xs text-primary/60 dark:text-white/60 border-l border-primary/10 dark:border-white/10 pl-6 h-8">
                                <a href="tel:+5588719085" className="flex items-center gap-2 hover:text-accent transition-colors whitespace-nowrap">
                                    <Phone size={14} />
                                    <span>55 8871 90 85</span>
                                </a>
                                <a href="https://xpertpharma.com.mx/contacto/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors whitespace-nowrap">
                                    <Mail size={14} />
                                    <span>contacto@xpertpharma.com.mx</span>
                                </a>
                            </div>
                        </div>

                        {/* RIGHT: CTA + Controls */}
                        <div className="flex items-center gap-4 md:gap-6">
                            {/* CTA Buttons (Desktop Only) */}
                            <div className="hidden lg:flex items-center gap-4">
                                <button
                                    onClick={() => window.dispatchEvent(new Event('open-newsletter'))}
                                    className="flex items-center gap-2 bg-transparent text-primary dark:text-white hover:text-accent dark:hover:text-accent transition-all duration-300 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border border-primary/20 dark:border-white/20 hover:border-accent"
                                >
                                    <Mail size={14} />
                                    <span>Newsletter</span>
                                </button>

                                <PremiumButton
                                    href="https://xpertpharma.com.mx/revista-digital/"
                                    size="sm"
                                    className="shadow-lg shadow-accent/20 text-xs px-6"
                                >
                                    Revista Digital
                                </PremiumButton>
                            </div>

                            <div className="flex items-center gap-3 pl-3 lg:pl-0 lg:border-l-0 border-l border-primary/10 dark:border-white/10">
                                {/* Theme Toggle */}
                                <button
                                    onClick={toggleTheme}
                                    className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary/5 dark:bg-white/10 flex items-center justify-center hover:bg-accent/20 dark:hover:bg-accent/20 transition-colors"
                                    aria-label="Toggle theme"
                                >
                                    {theme === 'light' ? <Sun size={18} className="text-accent" /> : <Moon size={18} className="text-accent" />}
                                </button>

                                {/* Menu Button */}
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="text-primary dark:text-white p-2 hover:text-accent transition-colors"
                                    aria-label="Toggle menu"
                                >
                                    {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>


            </motion.nav>

            {/* Mobile Menu - Arpeggio Style Overlay - MOVED OUTSIDE NAV TO FIX TRANSFORM CLIPPING */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-[100] bg-[#000B1D]/98 backdrop-blur-xl flex flex-col overflow-y-auto overflow-x-hidden"
                    >
                        {/* Background Logo (Screensaver Effect) - Desktop Only as requested */}
                        <div className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none z-0 overflow-hidden">
                            <motion.img
                                src={logoScreensaver}
                                alt=""
                                className="w-[30vw] max-w-[400px] opacity-[0.1] select-none grayscale-0"
                                animate={{
                                    scale: [1, 1.05, 1],
                                    opacity: [0.08, 0.12, 0.08]
                                }}
                                transition={{
                                    duration: 10,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />
                        </div>

                        {/* Top Bar: Contact (Left) & Close (Right) - z-10 for interactivity */}
                        <div className="w-full max-w-[1800px] mx-auto px-6 md:px-12 lg:px-16 shrink-0 z-10">
                            <div className="flex justify-between items-start py-3 md:py-4">
                                {/* Left: Meta Info (Socials & Contact) */}
                                <div className="flex flex-col gap-6 pt-2">
                                    {/* Socials */}
                                    <div className="flex gap-4">
                                        <a
                                            href="https://instagram.com/xpertpharma"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Síguenos en Instagram"
                                            className="text-white/60 hover:text-accent transition-colors"
                                        >
                                            <Instagram size={20} aria-hidden="true" />
                                        </a>
                                        <a
                                            href="https://linkedin.com/company/xpertpharma"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Síguenos en LinkedIn"
                                            className="text-white/60 hover:text-accent transition-colors"
                                        >
                                            <Linkedin size={20} aria-hidden="true" />
                                        </a>
                                    </div>

                                    {/* Contact */}
                                    <div className="space-y-2 text-xs font-serif tracking-widest text-white/40 uppercase">
                                        <p>Desde México</p>
                                        <a href="https://xpertpharma.com.mx/contacto/" target="_blank" rel="noopener noreferrer" className="block hover:text-accent transition-colors">
                                            contacto@xpertpharma.com.mx
                                        </a>
                                        <a href="tel:+5588719085" className="block hover:text-accent transition-colors">
                                            55 8871 90 85
                                        </a>
                                    </div>

                                    {/* Live Clock (Arpeggio Style) */}
                                    <div className="mt-8 pt-8 border-t border-white/10 hidden md:block">
                                        {/* Clock: BOLD and Sans-Serif as requested */}
                                        <div className="text-5xl lg:text-6xl font-bold text-white tracking-tight tabular-nums font-sans opacity-90">
                                            {currentTime.toLocaleTimeString('en-US', { hour12: false })}
                                        </div>
                                        <div className="text-xs text-accent/60 tracking-[0.2em] font-serif mt-4 uppercase">
                                            Zona Horaria (GMT{(() => {
                                                const offset = -currentTime.getTimezoneOffset() / 60;
                                                return offset >= 0 ? `+${offset}` : offset;
                                            })()})
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Close Button - Aligned with Navbar Open Button */}
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-white p-2 hover:text-accent transition-colors"
                                    aria-label="Cerrar menú"
                                >
                                    <X size={26} aria-hidden="true" />
                                </button>
                            </div>
                        </div>

                        {/* Mobile Clock */}
                        <div className="md:hidden px-6 pb-6 pt-0 z-10">
                            <div className="text-5xl font-bold text-white tracking-tight tabular-nums font-sans opacity-90">
                                {currentTime.toLocaleTimeString('en-US', { hour12: false })}
                            </div>
                        </div>

                        {/* Main Content: Massive Links */}
                        <div className="flex-1 flex flex-col justify-center items-end px-6 md:px-10 py-10 min-h-0 z-10">
                            <div className="flex flex-col items-end gap-6 md:gap-8 w-full">
                                {categories.map((category, index) => (
                                    <div key={category.name} className="flex flex-col items-end w-full">
                                        <motion.button
                                            initial={{ x: 50, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: index * 0.1, duration: 0.5, ease: "circOut" }}
                                            onClick={() => setActiveDropdown(activeDropdown === category.name ? null : category.name)}
                                            className={cn(
                                                "text-4xl md:text-6xl font-black tracking-tighter transition-all duration-500 uppercase text-right w-full bg-clip-text text-transparent bg-gradient-to-r from-accent to-white bg-[length:200%_100%] bg-right hover:bg-left",
                                                activeDropdown === category.name ? "bg-left text-accent" : ""
                                            )}
                                            style={{
                                                backgroundImage: activeDropdown === category.name
                                                    ? 'none'
                                                    : 'linear-gradient(to right, #D4AF37 50%, #ffffff 50%)'
                                            }}
                                        >
                                            {category.name}
                                        </motion.button>

                                        {/* Submenu */}
                                        <AnimatePresence>
                                            {activeDropdown === category.name && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                                    animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                                                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                                    className="overflow-hidden flex flex-col items-end gap-3 pr-1"
                                                >
                                                    {category.links.map((link) => (
                                                        <a
                                                            key={link.name}
                                                            href={link.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-lg md:text-xl text-white/50 hover:text-accent text-right transition-colors font-serif"
                                                        >
                                                            {link.name}
                                                        </a>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}

                                {/* Action Button */}
                                <motion.div
                                    initial={{ x: 50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="mt-8"
                                >
                                    <PremiumButton
                                        href="https://xpertpharma.com.mx/revista-digital/"
                                        className="text-lg px-8 py-4 shadow-2xl shadow-accent/20"
                                    >
                                        Revista Digital
                                    </PremiumButton>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
