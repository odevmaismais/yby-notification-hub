"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Search, User, Zap } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { useGlobalContext } from "@/context/GlobalContext";

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

export function Header() {
    const { isSandbox, toggleEnvironment } = useGlobalContext();

    return (
        <motion.header
            // Subtle background saturation change to indicate environment
            animate={{
                backgroundColor: isSandbox ? "rgba(226, 114, 91, 0.05)" : "transparent",
                borderColor: isSandbox ? "rgba(226, 114, 91, 0.2)" : "rgba(203, 213, 225, 0.2)"
            }}
            className="flex items-center justify-between px-8 py-4 border-b backdrop-blur-md sticky top-0 z-10"
        >
            <div className="flex items-center gap-4">
                {/* Sandbox Toggle */}
                <div className="flex items-center gap-3">
                    <span className={cn("text-xs font-semibold uppercase tracking-wider", isSandbox ? "text-accent" : "text-foreground/50")}>
                        Sandbox
                    </span>

                    <button
                        onClick={toggleEnvironment}
                        className={cn(
                            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background",
                            isSandbox ? "bg-accent/80" : "bg-primary"
                        )}
                    >
                        <span className="sr-only">Toggle environment</span>
                        <motion.span
                            layout
                            transition={{ type: "spring", stiffness: 700, damping: 30 }}
                            className={cn(
                                "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition-transform",
                                isSandbox ? "translate-x-6" : "translate-x-1"
                            )}
                        />
                    </button>

                    <span className={cn("text-xs font-semibold uppercase tracking-wider", !isSandbox ? "text-primary" : "text-foreground/50")}>
                        Production
                    </span>
                </div>

                {isSandbox && (
                    <div className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold bg-accent/20 text-accent rounded-full border border-accent/20">
                        <Zap size={10} />
                        Mock Data Active
                    </div>
                )}
            </div>

            <div className="flex items-center gap-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={16} />
                    <input
                        type="text"
                        placeholder="Search logs (tenantId, templateId)..."
                        className="w-80 bg-background/50 border border-tech/30 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/40"
                    />
                </div>

                <div className="flex items-center gap-4 text-foreground/70">
                    <button className="hover:text-primary transition-colors relative">
                        <Bell size={20} />
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent border-2 border-background"></span>
                        </span>
                    </button>

                    <div className="h-8 w-8 rounded-full bg-tech/30 border border-tech/50 flex items-center justify-center text-foreground hover:bg-tech/50 cursor-pointer transition-colors">
                        <User size={16} />
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
