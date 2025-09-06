function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="relative text-white bg-sky-950">
            {/* Soft radial glow background */}
            <div
                className="absolute inset-0 pointer-events-none opacity-70"
                style={{
                    background:
                        "radial-gradient(1200px 400px at 20% 0%, rgba(251, 191, 36, 0.06), transparent 60%), radial-gradient(900px 300px at 80% 20%, rgba(253, 224, 71, 0.05), transparent 60%)",
                }}
            />

            <div className="relative max-w-7xl mx-auto px-6 py-12">
                <div className="grid gap-10 sm:gap-12 sm:grid-cols-3">
                    {/* About */}
                    <div>
                        <h3 className="text-2xl font-semibold tracking-wide drop-shadow-[0_0_7px_yellow]">Little Lanterns</h3>
                        <p className="mt-3 text-white/80 leading-relaxed">
                            This playful project celebrates the quiet magic of fireflies. Their glow is more
                            than a trick of light—it’s a living signal in the dark. Many glow-makers in nature
                            have already vanished. Let’s not add fireflies to that list.
                        </p>
                    </div>

                    {/* Gentle actions */}
                    <div>
                        <h4 className="text-amber-200 font-medium">How to keep nights alive</h4>
                        <ul className="mt-3 space-y-2 text-white/85">
                            <li className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]"></span>
                                Plant native, un-mowed corners for larvae to thrive.
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]"></span>
                                Dim outdoor lights. Choose warm, shielded, motion-based lighting.
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]"></span>
                                Skip pesticides—keep the tiny food web intact.
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]"></span>
                                Leave a little wild: logs, leaf litter, and damp places.
                            </li>
                        </ul>
                    </div>

                    {/* Call to action */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-amber-200 font-medium">Protect the glow</h4>
                        <p className="text-white/85">
                            Fireflies are gentle storytellers of healthy nights. If we care now, their
                            quiet signals won’t fade into memory.
                        </p>
                        <a
                            href="#protect-fireflies"
                            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-white transition-all hover:bg-white/10 hover:border-white/30 shadow-[0_0_12px_rgba(252,211,77,0.25)]"
                        >
                            <span className="relative">
                                <span className="absolute -inset-2 rounded-lg opacity-30 blur-md bg-amber-300"></span>
                                <span className="relative font-semibold tracking-wide">I’ll keep nights dark</span>
                            </span>
                        </a>
                        <p className="text-xs text-white/60">A simple promise goes a long way.</p>
                    </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-4 text-xs text-white/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <span>© {year} Firefly • Made for fun—keep the night wild</span>
                    <span className="text-white/50">Let’s protect living lights before they’re only legends.</span>
                </div>
            </div>

            {/* Subtle button glow animation */}
            <style>{`
                @keyframes softPulse { 0%,100% { opacity: .7 } 50% { opacity: 1 } }
                a[href="#protect-fireflies"] span.absolute { animation: softPulse 2.4s ease-in-out infinite; }
            `}</style>
        </footer>
    );
}

export default Footer;