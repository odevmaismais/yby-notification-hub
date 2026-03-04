"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

export default function WhatsAppChannel() {
    const { providers, connectProvider } = useGlobalContext();
    const [isAdding, setIsAdding] = useState(false);

    // Form State
    const [phoneNumberId, setPhoneNumberId] = useState("");
    const [wabaId, setWabaId] = useState("");
    const [bearerToken, setBearerToken] = useState("");

    // Provider state
    const metaProvider = providers.find(p => p.id === "prov_wa_1");
    const isConnected = metaProvider?.status === "Connected";

    const handleConnect = (e: React.FormEvent) => {
        e.preventDefault();
        if (!phoneNumberId || !wabaId || !bearerToken) return;

        connectProvider("prov_wa_1", `EA...${bearerToken.slice(-4)}`);
        setIsAdding(false);
        setPhoneNumberId("");
        setWabaId("");
        setBearerToken("");
    };
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">WhatsApp</h1>
                <p className="text-foreground/60 font-sans">
                    Manage your WhatsApp Business API instances and templates.
                </p>
            </div>

            <div className={`bg-background/60 backdrop-blur-xl border ${isConnected ? 'border-[#052E16]' : 'border-tech/20'} rounded-2xl p-8 shadow-sm flex-1 flex flex-col items-center justify-center text-center transition-colors duration-500`}>
                <div className={`w-16 h-16 rounded-2xl ${isConnected ? 'bg-[#052E16]/20 text-[#052E16]' : 'bg-primary/10 text-primary'} flex items-center justify-center mb-6 transition-colors duration-500`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
                </div>

                {isConnected ? (
                    <>
                        <h3 className="text-xl font-display font-semibold mb-2 flex items-center justify-center gap-2">
                            WhatsApp Business <CheckCircle2 className="text-[#052E16]" size={20} />
                        </h3>
                        <p className="text-foreground/60 max-w-md mb-8">
                            Your Meta instance is active and ready to send WhatsApp template messages.
                        </p>
                        <button
                            onClick={() => setIsAdding(true)}
                            className="bg-white/5 hover:bg-white/10 text-foreground font-medium px-6 py-2.5 rounded-lg transition-colors border border-white/10"
                        >
                            Instance Settings
                        </button>
                    </>
                ) : (
                    <>
                        <h3 className="text-xl font-display font-semibold mb-2">No Active Instances</h3>
                        <p className="text-foreground/60 max-w-md mb-8">
                            You haven't configured any WhatsApp Business accounts yet. Add an instance to start sending messages.
                        </p>
                        <button
                            onClick={() => setIsAdding(true)}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-2.5 rounded-lg transition-colors"
                        >
                            Connect WhatsApp Business
                        </button>
                    </>
                )}
            </div>

            <AnimatePresence>
                {isAdding && (
                    <div className="fixed inset-0 z-50 flex justify-end">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                            onClick={() => setIsAdding(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="relative w-full max-w-md h-full bg-[#0A0A0A] border-l border-tech/20 shadow-2xl flex flex-col"
                        >
                            <div className="px-6 py-6 border-b border-tech/10 flex items-center justify-between">
                                <h2 className="text-xl font-display font-semibold flex items-center gap-2">
                                    <svg className="text-primary w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
                                    Connect WhatsApp
                                </h2>
                                <button
                                    onClick={() => setIsAdding(false)}
                                    className="p-2 hover:bg-white/5 rounded-lg transition-colors text-foreground/60 hover:text-foreground"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto flex-1">
                                <form id="wa-form" onSubmit={handleConnect} className="space-y-6">
                                    <div className="bg-[#052E16]/10 border border-[#052E16]/20 p-4 rounded-xl mb-2">
                                        <p className="text-sm text-foreground/80 leading-relaxed">
                                            Create a custom app in your <a href="#" className="text-primary underline">Meta App Dashboard</a>, add WhatsApp to the app, and generate a system user token to configure these fields.
                                        </p>
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            Phone Number ID
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={phoneNumberId}
                                            onChange={(e) => setPhoneNumberId(e.target.value)}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                            placeholder="104629471946281"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            WABA ID (Business Account ID)
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={wabaId}
                                            onChange={(e) => setWabaId(e.target.value)}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                            placeholder="104629471946281"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            Permanent Bearer Token
                                        </label>
                                        <textarea
                                            required
                                            value={bearerToken}
                                            onChange={(e) => setBearerToken(e.target.value)}
                                            rows={3}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors resize-none"
                                            placeholder="EAAM... (System User Token)"
                                        />
                                    </div>
                                </form>
                            </div>

                            <div className="p-6 border-t border-tech/10 bg-white/[0.02]">
                                <button
                                    type="submit"
                                    form="wa-form"
                                    disabled={!phoneNumberId || !wabaId || !bearerToken}
                                    className="w-full bg-[#052E16] hover:bg-[#052E16]/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-50"
                                >
                                    Connect WhatsApp
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
