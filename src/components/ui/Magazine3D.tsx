import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '../../utils/cn';

import logoPharmaGold from '../../assets/logo-pharma-gold.webp';

interface Magazine3DProps {
    image?: string;
    title: string;
    subtitle?: string;
    color?: string;
    className?: string;
    onClick?: () => void;
}

export const Magazine3D = ({ image, title, subtitle, color = '#E4CC84', className, onClick }: Magazine3DProps) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(useTransform(y, [-100, 100], [30, -30]), {
        damping: 15,
        stiffness: 150,
    });
    const rotateY = useSpring(useTransform(x, [-100, 100], [-30, 30]), {
        damping: 15,
        stiffness: 150,
    });

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = event.clientX - rect.left - width / 2;
        const mouseY = event.clientY - rect.top - height / 2;

        x.set(mouseX);
        y.set(mouseY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    // Magazine Configuration
    const width = 280;
    const height = 370;
    const spineWidth = 14;
    const zOffset = spineWidth / 2;

    return (
        <div
            className={cn("relative group perspective-[1500px]", className, onClick && "cursor-pointer")}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            style={{ width, height }}
        >
            <motion.div
                style={{
                    width: '100%',
                    height: '100%',
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                className="relative w-full h-full transition-shadow duration-500 ease-out group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]"
            >
                {/* Front Cover */}
                <div
                    className="absolute inset-0 bg-white rounded-r-[4px] rounded-l-[1px] overflow-hidden"
                    style={{
                        transform: `translateZ(${zOffset}px)`,
                        backfaceVisibility: 'hidden',
                    }}
                    title={title}
                >
                    {image ? (
                        <div
                            className="w-full h-full rounded-r-[4px] rounded-l-[1px] bg-white"
                            style={{
                                backgroundImage: `url(${image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat'
                            }}
                        />
                    ) : (
                        // CSS-Only Premium Fallback
                        <div className="w-full h-full rounded-r-[4px] rounded-l-[1px] relative flex flex-col bg-primary border-r border-white/10">
                            {/* Gradients & Texture */}
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/50 via-primary to-primary opacity-100" />
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />

                            <div className="relative z-10 p-6 flex flex-col h-full justify-between">
                                {/* Logo Corner */}
                                <div className="w-24 mb-6">
                                    <img src={logoPharmaGold} alt="Xpert Pharma" className="w-full h-auto drop-shadow-[0_2px_4px_rgba(0,0,0,1)]" />
                                </div>

                                {/* Content Area */}
                                <div className="space-y-3 pb-4">
                                    {subtitle && (
                                        <p className="text-accent text-[10px] uppercase tracking-[0.3em] font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                                            {subtitle}
                                        </p>
                                    )}
                                    <h3 className="text-white text-2xl font-black leading-tight uppercase tracking-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                                        {title}
                                    </h3>
                                    <div className="h-1 w-12 bg-accent mt-4 shadow-[0_0_10px_rgba(196,169,98,0.5)]" />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Interactive Highlight (Glass Reflection) */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-overlay" />
                </div>

                {/* Spine */}
                <div
                    className="absolute left-0 top-0 bottom-0"
                    style={{
                        width: spineWidth,
                        transform: `translateX(-${zOffset}px) rotateY(-90deg)`,
                        background: color,
                        backfaceVisibility: 'hidden',
                        boxShadow: 'inset -2px 0 5px rgba(0,0,0,0.2)'
                    }}
                />

                {/* Left Shadow (Inner Spine Shadow) */}
                <div
                    className="absolute left-0 top-0 bottom-0 z-20 pointer-events-none"
                    style={{
                        width: '4px',
                        transform: `translateZ(${zOffset + 1}px)`,
                        background: 'linear-gradient(to right, rgba(0,0,0,0.2), transparent)'
                    }}
                />

                {/* Back Cover */}
                <div
                    className="absolute inset-0 bg-white rounded-l-[4px]"
                    style={{
                        transform: `rotateY(180deg) translateZ(${zOffset}px)`,
                        backfaceVisibility: 'hidden',
                        backgroundColor: color,
                    }}
                />

            </motion.div>
        </div>
    );
};
