import { Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer = () => {


    return (
        <footer className="relative bg-primary text-white overflow-hidden">
            {/* Decorative Top Border */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

            {/* Pattern Background */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }} />
            </div>

            <div className="relative max-w-[1600px] mx-auto px-6 md:px-12 py-20">
                {/* Top Section */}
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-10 mb-16">
                    {/* Brand Column */}
                    <div className="xl:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <img src="https://xpertpharma.com.mx/wp-content/uploads/LOGO-XPERTPHARMA-BLANCO.webp" alt="Xpert Pharma" className="h-16 mb-6" />

                            {/* Social Links */}
                            <div className="flex gap-4 mb-8">
                                {[
                                    { Icon: Instagram, href: 'https://www.instagram.com/xpert.pharma/' },
                                    { Icon: Linkedin, href: 'https://www.linkedin.com/company/xpertpharma' }
                                ].map(({ Icon, href }, index) => (
                                    <motion.a
                                        key={href}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="w-10 h-10 rounded-full border-2 border-white/20 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-300 group"
                                    >
                                        <Icon size={18} className="group-hover:scale-110 transition-transform" />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Navigation Columns */}
                    {[
                        {
                            title: 'Académicas',
                            links: [
                                { name: 'Aula Médica', href: 'https://xpertpharma.com.mx/category/aula-medica/' },
                                { name: 'Colaboración', href: 'https://xpertpharma.com.mx/category/colaboracion-del-experto/' },
                                { name: 'Panorama Médico', href: 'https://xpertpharma.com.mx/category/panorama-medico/' },
                            ]
                        },
                        {
                            title: 'Especialidad',
                            links: [
                                { name: 'Portada', href: 'https://xpertpharma.com.mx/category/portada/' },
                                { name: 'Marca Líder', href: 'https://xpertpharma.com.mx/category/marca-lider/' },
                                { name: 'Visión Especialista', href: 'https://xpertpharma.com.mx/category/vision-del-especialista/' },
                            ]
                        },
                        {
                            title: 'Estilo de Vida',
                            links: [
                                { name: 'De la vid a la copa', href: 'https://xpertpharma.com.mx/category/de-la-vid-a-la-copa/' },
                                { name: 'Fuera del Consultorio', href: 'https://xpertpharma.com.mx/category/fuera-del-consultorio/' },
                                { name: 'Al pie de la letra', href: 'https://xpertpharma.com.mx/category/al-pie-de-la-letra/' },
                                { name: 'Galenocotidiano', href: 'https://xpertpharma.com.mx/category/galenocotidiano/' },
                                { name: 'Más allá del fármaco', href: 'https://xpertpharma.com.mx/category/mas-alla-del-farmaco/' },
                            ]
                        },
                        {
                            title: 'Vanguardia Digital',
                            links: [
                                { name: 'Numeralia', href: 'https://xpertpharma.com.mx/category/numeralia/' },
                                { name: 'Tecnopíldoras', href: 'https://xpertpharma.com.mx/category/tecnopildoras/' },
                                { name: 'Agenda de Salud', href: 'https://xpertpharma.com.mx/category/agenda-de-salud/' },
                            ]
                        }
                    ].map((column, colIndex) => (
                        <motion.div
                            key={column.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: colIndex * 0.1 }}
                        >
                            <h4 className="font-serif text-lg mb-6 pb-2 border-b border-accent/30 inline-block text-accent">
                                {column.title}
                            </h4>
                            <ul className="space-y-2.5">
                                {column.links.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            target={link.href.startsWith('http') ? '_blank' : undefined}
                                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            className="text-white/70 hover:text-accent transition-colors text-xs lg:text-sm flex items-center gap-2 group"
                                        >
                                            <span className="group-hover:translate-x-1 transition-transform duration-300 truncate max-w-[180px] block" title={link.name}>{link.name}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Second Level: Corporativo & Legales */}
                <div className="mb-16 border-t border-white/10 pt-12">
                    <h4 className="font-serif text-lg mb-8 text-accent">Corporativo & Legales</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Column 1 */}
                        <div className="space-y-3">
                            <a href="https://xpertpharma.com.mx/nosotros/" target="_blank" rel="noopener noreferrer" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Nosotros</a>
                            <a href="https://xpertpharma.com.mx/contacto/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">
                                <Mail size={14} /> Contacto
                            </a>
                        </div>
                        {/* Column 2 */}
                        <div className="space-y-3">
                            <a href="https://xpertpharma.com.mx/preguntas-frecuentes/" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Preguntas Frecuentes</a>
                            <a href="https://xpertpharma.com.mx/aviso-legal/" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Aviso Legal</a>
                        </div>
                        {/* Column 3 */}
                        <div className="space-y-3">
                            <a href="https://xpertpharma.com.mx/descargo-de-responsabilidad/" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Descargo de Responsabilidad</a>
                            <a href="https://xpertpharma.com.mx/politica-de-privacidad/" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Política de Privacidad</a>
                            <a href="https://xpertpharma.com.mx/terminos-y-condiciones/" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Términos y Condiciones</a>
                        </div>
                        {/* Column 4 */}
                        <div className="space-y-3">
                            <a href="https://xpertpharma.com.mx/politica-de-cookies/" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Política de Cookies</a>
                            <a href="https://xpertpharma.com.mx/?page_id=1609&preview=true" className="block text-white/70 hover:text-accent transition-colors text-xs lg:text-sm">Información Adicional</a>
                            <a href="tel:+5588719085" className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors text-xs lg:text-sm font-bold text-accent">
                                <Phone size={14} /> 55 8871 90 85
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-white/40 text-xs uppercase tracking-widest"
                        >
                            © {new Date().getFullYear()} Xpert Pharma México. Todos los derechos reservados.
                            <span
                                onClick={() => {
                                    sessionStorage.clear();
                                    localStorage.clear();
                                    window.location.reload();
                                }}
                                className="cursor-pointer opacity-10 hover:opacity-100 transition-opacity ml-1 z-50 relative"
                                title="Forzar actualización (Limpiar Caché)"
                            >
                                *
                            </span>
                        </motion.p>


                    </div>
                </div>
            </div>


            {/* Third Level: Massive Brand Text */}
            <div className="w-full text-center pt-20 pb-0">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="text-[17vw] md:text-[14vw] leading-[0.8] font-black tracking-tighter bg-gradient-to-b from-[#C4A962] via-[#C4A962]/80 to-transparent bg-clip-text text-transparent select-none pointer-events-none relative z-10"
                >
                    XPERT PHARMA
                </motion.h2>
            </div>
        </footer>
    );
};
