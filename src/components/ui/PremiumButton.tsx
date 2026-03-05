import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import React from 'react';
import { cn } from '../../utils/cn';

interface PremiumButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    className?: string;
    icon?: React.ReactNode;
    variant?: 'gold' | 'primary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}

export const PremiumButton = ({
    children,
    href,
    onClick,
    className,
    icon,
    variant = 'gold',
    size = 'md'
}: PremiumButtonProps) => {

    // Size configurations
    const sizeClasses = {
        sm: "px-4 py-2 text-xs",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base"
    };

    // Variant configurations
    const variantClasses = {
        gold: "bg-gradient-to-r from-[#C4A962] via-[#E5D5A0] to-[#C4A962] text-primary",
        primary: "bg-primary text-white border border-white/10",
        outline: "bg-transparent border border-[#C4A962] text-[#C4A962] hover:bg-[#C4A962]/10"
    };

    const Content = () => (
        <div className="relative flex items-center justify-center gap-2 font-bold tracking-wider uppercase z-10">
            {children}
            {icon || <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />}
        </div>
    );

    const ButtonBody = (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "group relative rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer",
                sizeClasses[size],
                variantClasses[variant],
                className
            )}
        >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent z-20" />

            {/* Shine Overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-t from-white to-transparent transition-opacity duration-300 pointer-events-none" />

            {/* Sparkles (Only for Gold variant) */}
            {variant === 'gold' && (
                <>
                    <motion.div
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0.5, 1, 0.5],
                            rotate: [0, 180]
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        className="absolute top-1 right-2 text-white/60 pointer-events-none"
                    >
                        <Sparkles size={8} />
                    </motion.div>
                    <motion.div
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0.5, 1, 0.5],
                            rotate: [180, 0]
                        }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                        className="absolute bottom-1 left-3 text-white/50 pointer-events-none"
                    >
                        <Sparkles size={6} />
                    </motion.div>
                </>
            )}

            <Content />
        </motion.div>
    );

    if (href) {
        return (
            <a href={href} onClick={onClick} className="inline-block">
                {ButtonBody}
            </a>
        );
    }

    return (
        <button onClick={onClick} className="inline-block">
            {ButtonBody}
        </button>
    );
};
