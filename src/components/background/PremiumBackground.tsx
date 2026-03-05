
export const PremiumBackground = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#000B1D]">
            {/* 1. Cinematic DNA Background - Slow Zoom Out */}
            {/* 1. Cinematic Video Background */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-60"
                >
                    <source src="https://d2pas86kykpvmq.cloudfront.net/landings/particles/videos/bg-main.mp4" type="video/mp4" />
                </video>
            </div>

            {/* 2. Heavy Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#000B1D] via-[#000B1D]/80 to-[#000B1D]/40 mix-blend-multiply z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000B1D] via-transparent to-[#000B1D]/60 z-10" />

            {/* 3. Gold Atmospheric Glow (Right Side) */}
            <div className="absolute top-[-20%] right-[-10%] w-[70vw] h-[70vh] rounded-full bg-[#C4A962] blur-[150px] opacity-20 mix-blend-screen z-10 animate-pulse" style={{ animationDuration: '8s' }} />

            {/* 4. Deep Blue Depth (Left Side) - Reinforcing text area */}
            <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vh] rounded-full bg-[#001E45] blur-[120px] opacity-40 mix-blend-multiply z-10" />

            {/* 5. Noise Texture Overlay (Film Grain) */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay z-20"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    transform: 'translateZ(0)',
                }}
            />

            {/* 4. Vignette for Focus */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000B1D_100%)] opacity-80" />

            {/* 5. Fine Grid Overlay (Optional Technical Feel) */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                    backgroundSize: '100px 100px'
                }}
            />
        </div>
    );
};
