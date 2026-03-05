import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
}

export const ParticleMouse = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [particles, setParticles] = useState<Particle[]>([]);
    const { theme } = useTheme();

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });

            // Add new particle less frequently to avoid clustering
            if (Math.random() > 0.5) {
                const newParticle = {
                    id: Date.now() + Math.random(),
                    x: e.clientX,
                    y: e.clientY,
                    size: Math.random() * 8 + 4, // Variable size 4px-12px
                };
                setParticles((prev) => [...prev.slice(-20), newParticle]); // Limit to 20 active particles
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Cleanup logic
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();
            setParticles((prev) => prev.filter((p) => now - p.id < 1500)); // Live for 1.5s
        }, 200);
        return () => clearInterval(interval);
    }, []);

    // Color palette based on theme
    const primaryColor = theme === 'dark' ? 'rgba(196,169,98,0.6)' : 'rgba(0,30,69,0.4)'; // Gold in dark, Blue in light
    const secondaryColor = theme === 'dark' ? 'rgba(255,255,255,0.4)' : 'rgba(196,169,98,0.5)';

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            <AnimatePresence>
                {particles.map((particle, i) => (
                    <motion.div
                        key={particle.id}
                        initial={{ opacity: 0.6, scale: 0.2 }}
                        animate={{
                            opacity: 0,
                            scale: 2,
                            // Gentle natural drift
                            x: particle.x + (i % 2 === 0 ? 20 : -20),
                            y: particle.y + 20
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="absolute rounded-full blur-[1px]"
                        style={{
                            left: 0,
                            top: 0,
                            width: particle.size,
                            height: particle.size,
                            backgroundColor: i % 3 === 0 ? secondaryColor : primaryColor,
                            // Sometimes render as a ring/molecule node
                            border: i % 2 === 0 ? `1px solid ${primaryColor}` : 'none',
                        }}
                    >
                        {/* Optional: Simple geometric inner dot for molecule feel */}
                        {i % 2 === 0 && (
                            <div
                                className="w-[30%] h-[30%] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                style={{ backgroundColor: secondaryColor }}
                            />
                        )}
                    </motion.div>
                ))}
            </AnimatePresence>

            {/* Main Cursor: Clean ring instead of solid dot */}
            <motion.div
                className="absolute w-6 h-6 border-2 border-accent/80 rounded-full mix-blend-difference"
                animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
                transition={{ type: "spring", stiffness: 800, damping: 35, mass: 0.5 }}
            />
            <motion.div
                className="absolute w-1 h-1 bg-accent rounded-full"
                animate={{ x: mousePosition.x - 2, y: mousePosition.y - 2 }}
                transition={{ duration: 0 }} // Instant follow for core
            />
        </div>
    );
};
