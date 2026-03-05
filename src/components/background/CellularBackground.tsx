import { motion } from 'framer-motion';

export const CellularBackground = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-primary">
            {/* 1. Base Dark Layer */}
            <div className="absolute inset-0 bg-[#000B1D]" />

            {/* 2. Cellular Image with Slow Pan Effect */}
            <motion.div
                initial={{ scale: 1.1, x: -20, y: -20 }}
                animate={{
                    x: [0, -30, 0],
                    y: [0, -20, 0],
                }}
                transition={{
                    duration: 30,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "reverse"
                }}
                className="absolute inset-0"
            >
                <img
                    src={`${import.meta.env.BASE_URL}dark_cellular_background.png`}
                    alt="Cellular Background"
                    className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
                />
            </motion.div>

            {/* 3. Gradient Overlays for Depth & Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/20" />

            {/* 4. Subtle Purple/Blue Accents (Matching Scope Look) */}
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-purple-900/10 to-transparent mix-blend-screen pointer-events-none" />
        </div>
    );
};
