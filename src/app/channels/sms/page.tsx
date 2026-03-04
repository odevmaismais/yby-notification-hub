"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

export default function SMSChannel() {
    const { providers, connectProvider } = useGlobalContext();
    const [isAdding, setIsAdding] = useState(false);

    // Form State
    const [accountSid, setAccountSid] = useState("");
    const [authToken, setAuthToken] = useState("");

    // Provider state
    const twilioProvider = providers.find(p => p.id === "prov_tw_1");
    const isConnected = twilioProvider?.status === "Connected";

    const handleConnect = (e: React.FormEvent) => {
        e.preventDefault();
        if (!accountSid || !authToken) return;

        connectProvider("prov_tw_1", `AC...${accountSid.slice(-4)}`);
        setIsAdding(false);
        setAccountSid("");
        setAuthToken("");
    };
    return (
        <div className="flex flex-col gap-6 h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">SMS Integration</h1>
                <p className="text-foreground/60 font-sans">
                    Configure short codes, sender IDs, and SMS routing policies.
                </p>
            </div>

            <div className={`bg-background/60 backdrop-blur-xl border ${isConnected ? 'border-[#052E16]' : 'border-tech/20'} rounded-2xl p-8 shadow-sm flex-1 flex flex-col items-center justify-center text-center transition-colors duration-500`}>
                <div className={`w-16 h-16 rounded-2xl ${isConnected ? 'bg-[#052E16]/20 text-[#052E16]' : 'bg-accent/10 text-accent'} flex items-center justify-center mb-6 transition-colors duration-500`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                </div>

                {isConnected ? (
                    <>
                        <h3 className="text-xl font-display font-semibold mb-2 flex items-center justify-center gap-2">
                            Twilio <CheckCircle2 className="text-[#052E16]" size={20} />
                        </h3>
                        <p className="text-foreground/60 max-w-md mb-8">
                            Your Twilio account is active and processing SMS channels natively.
                        </p>
                        <button
                            onClick={() => setIsAdding(true)}
                            className="bg-white/5 hover:bg-white/10 text-foreground font-medium px-6 py-2.5 rounded-lg transition-colors border border-white/10"
                        >
                            Update Credentials
                        </button>
                    </>
                ) : (
                    <>
                        <h3 className="text-xl font-display font-semibold mb-2">SMS Configuration</h3>
                        <p className="text-foreground/60 max-w-md mb-8">
                            Use the BYOL (Bring Your Own License) model. Connect your Twilio, Sinch, or Route Mobile credentials.
                        </p>
                        <button
                            onClick={() => setIsAdding(true)}
                            className="bg-accent hover:bg-accent/90 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
                        >
                            Add SMS Provider
                        </button>
                    </>
                )}
            </div>

            <AnimatePresence>
                {isAdding && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                            onClick={() => setIsAdding(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-lg bg-[#0A0A0A] border border-tech/20 rounded-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="px-6 py-5 border-b border-tech/10 flex items-center justify-between">
                                <h2 className="text-lg font-display font-semibold">Connect Twilio Account</h2>
                                <button
                                    onClick={() => setIsAdding(false)}
                                    className="p-2 hover:bg-white/5 rounded-lg transition-colors text-foreground/60 hover:text-foreground"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6">
                                <form id="twilio-form" onSubmit={handleConnect} className="space-y-5">
                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            Account SID
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={accountSid}
                                            onChange={(e) => setAccountSid(e.target.value)}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                            placeholder="AC_your_twilio_account_sid"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider block mb-2">
                                            Auth Token
                                        </label>
                                        <input
                                            type="password"
                                            required
                                            value={authToken}
                                            onChange={(e) => setAuthToken(e.target.value)}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                            placeholder="••••••••••••••••••••••••••••••••"
                                        />
                                    </div>
                                </form>
                            </div>

                            <div className="p-6 pt-4 border-t border-tech/10 bg-white/[0.02]">
                                <button
                                    type="submit"
                                    form="twilio-form"
                                    disabled={!accountSid || !authToken}
                                    className="w-full bg-[#052E16] hover:bg-[#052E16]/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-50"
                                >
                                    Connect Provider
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
