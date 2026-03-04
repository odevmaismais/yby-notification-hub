"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { motion } from "framer-motion";
import { useGlobalContext } from "@/context/GlobalContext";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { isSandbox } = useGlobalContext();

    const isAuthRoute = pathname === "/login" || pathname === "/onboarding";

    if (isAuthRoute) {
        return <div className="min-h-screen bg-background text-foreground font-sans">{children}</div>;
    }

    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {/* Subtle background gradient to add a biological/organic feel */}
                <motion.div
                    animate={{
                        opacity: isSandbox ? 0.4 : 0.8,
                        background: isSandbox
                            ? "radial-gradient(circle at top right, rgba(226, 114, 91, 0.08), transparent 40%)"
                            : "radial-gradient(circle at top right, rgba(5, 46, 22, 0.08), transparent 40%)"
                    }}
                    className="absolute inset-0 pointer-events-none transition-opacity duration-700"
                />

                <Header />

                <main className="flex-1 overflow-y-auto z-0 p-8">
                    <div className="max-w-7xl mx-auto h-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
