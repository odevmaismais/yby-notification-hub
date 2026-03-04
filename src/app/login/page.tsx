"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGlobalContext } from "@/context/GlobalContext";
import { ArrowRight, Leaf } from "lucide-react";

export default function LoginPage() {
    const { login } = useGlobalContext();
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Fake auth delay
        setTimeout(() => {
            login({
                name: "Admin User",
                email: "admin@acme.corp",
                avatarUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=AdminUser&backgroundColor=F5F5F0&shape1Color=052E16"
            });
        }, 800);
    };

    return (
        <div className="flex h-screen w-full items-center justify-center p-4 bg-background overflow-hidden relative">
            {/* Bio-Cyber Organic Gradient Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[100px] mix-blend-screen" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-md relative z-10"
            >
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                        <Leaf className="text-primary" size={32} />
                    </div>
                    <h1 className="text-3xl font-display font-bold text-center">Protocolo Yby</h1>
                    <p className="text-foreground/50 text-center mt-2 px-6">
                        The ultimate high-throughput notification orchestrator.
                    </p>
                </div>

                <div className="bg-[#0A0A0A] border border-tech/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                    <form onSubmit={handleLogin} className="flex flex-col gap-5">
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Email Work</label>
                            <input
                                type="email"
                                required
                                defaultValue="admin@acme.corp"
                                className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/40 transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Master Password</label>
                            <input
                                type="password"
                                required
                                defaultValue="senhaFalsa123"
                                className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/40 transition-colors tracking-widest"
                            />
                        </div>

                        <button
                            disabled={isLoading}
                            type="submit"
                            className="w-full mt-4 bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Establish Link
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-tech/10 text-center">
                        <p className="text-xs text-foreground/40 font-mono">
                            By continuing, you establish a secure connection via Bio-Cyber network.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
