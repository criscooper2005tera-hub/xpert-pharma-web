import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useMemo, useEffect } from 'react';

interface AnimatedLogoBackgroundProps {
    logoUrl: string;
    count?: number;
}



// Optimization: Use fixed positions based on window size to avoid getBoundingClientRect
const OptimizedLogoItem = ({ logo, mouseX, mouseY, logoUrl }: { logo: any, mouseX: any, mouseY: any, logoUrl: string }) => {
    const radius = 400; // Increased radius
    const strength = 100;

    // Use pure math transform based on percentages
    const x = useTransform([mouseX, mouseY], ([mx, my]) => {
        // This runs on every frame mouse moves.
        // innerWidth access forces layout thrashing if layout changed? No, it's just a property read.
        const winW = typeof window !== 'undefined' ? window.innerWidth : 1000;
        const winH = typeof window !== 'undefined' ? window.innerHeight : 1000;

        const logoX = (logo.x / 100) * winW;
        const logoY = (logo.y / 100) * winH;

        const dx = (mx as number) - logoX;
        const dy = (my as number) - logoY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < radius) {
            const force = Math.pow((radius - distance) / radius, 2); // Easing the force
            const angle = Math.atan2(dy, dx);
            return -Math.cos(angle) * force * strength;
        }
        return 0;
    });

    const y = useTransform([mouseX, mouseY], ([mx, my]) => {
        const winW = typeof window !== 'undefined' ? window.innerWidth : 1000;
        const winH = typeof window !== 'undefined' ? window.innerHeight : 1000;

        const logoX = (logo.x / 100) * winW;
        const logoY = (logo.y / 100) * winH;

        const dx = (mx as number) - logoX;
        const dy = (my as number) - logoY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < radius) {
            const force = Math.pow((radius - distance) / radius, 2);
            const angle = Math.atan2(dy, dx);
            return -Math.sin(angle) * force * strength;
        }
        return 0;
    });

    return (
        <motion.div
            className="absolute"
            initial={{ left: `${logo.x}%`, top: `${logo.y}%` }}
            style={{ x, y, opacity: logo.opacity, scale: logo.scale }}
        >
            <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: logo.duration, repeat: Infinity, ease: "linear", delay: logo.delay }}
            >
                <img src={logoUrl} alt="" className="w-32 h-32 object-contain select-none" draggable={false} />
            </motion.div>
        </motion.div>
    );
};

export const AnimatedLogoBackground = ({ logoUrl, count = 20 }: AnimatedLogoBackgroundProps) => {
    const mouseX = useMotionValue(-1000); // Start outside
    const mouseY = useMotionValue(-1000);

    const springConfig = { damping: 20, stiffness: 200, mass: 0.5 }; // Bouncy spring
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const logos = useMemo(() => {
        // Grid based distribution to prevent overlap
        // Calculate grid dimensions
        const cols = Math.ceil(Math.sqrt(count));
        const rows = Math.ceil(count / cols);

        return Array.from({ length: count }, (_, i) => {
            // Grid position
            const row = Math.floor(i / cols);
            const col = i % cols;

            // Cell dimensions in percentage
            const cellWidth = 100 / cols;
            const cellHeight = 100 / rows;

            // Add jitter within the cell (keep away from edges)
            // Center of cell is (col * cellWidth + cellWidth/2, row * cellHeight + cellHeight/2)
            // We allow random movement within 60% of the cell to ensure gap
            const jitterX = (Math.random() - 0.5) * (cellWidth * 0.6);
            const jitterY = (Math.random() - 0.5) * (cellHeight * 0.6);

            const x = (col * cellWidth) + (cellWidth / 2) + jitterX;
            const y = (row * cellHeight) + (cellHeight / 2) + jitterY;

            return {
                id: i,
                x, // Percentage 0-100
                y, // Percentage 0-100
                scale: 0.3 + Math.random() * 0.5, // Slightly reduced max scale to help with space
                duration: 30 + Math.random() * 40,
                delay: Math.random() * 5,
                opacity: 0.05 + Math.random() * 0.08,
                moveFactor: 20 + Math.random() * 60,
            };
        });
    }, [count]);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {logos.map((logo) => (
                <OptimizedLogoItem
                    key={logo.id}
                    logo={logo}
                    mouseX={springX}
                    mouseY={springY}
                    logoUrl={logoUrl}
                />
            ))}
        </div>
    );
};
