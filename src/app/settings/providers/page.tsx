"use client";

import { useGlobalContext, Provider } from "@/context/GlobalContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Key, Link as LinkIcon, X, Server, ShieldCheck, Plus } from "lucide-react";

export default function ProvidersPage() {
    const { providers, connectProvider } = useGlobalContext();
    const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    // Form states
    const [apiKey, setApiKey] = useState("");
    const [accountId, setAccountId] = useState("");

    const handleConnect = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProvider) return;

        setIsConnecting(true);
        // Simulate network delay connecting to provider
        setTimeout(() => {
            const maskedKey = `${apiKey.substring(0, 4)}...${apiKey.slice(-4)}`;
            connectProvider(selectedProvider.id, maskedKey);
            setIsConnecting(false);
            setSelectedProvider(null);
            setApiKey("");
            setAccountId("");
        }, 1500);
    };

    const openConnectModal = (p: Provider) => {
        if (p.status === "Connected") return;
        setSelectedProvider(p);
    };

    return (
        <div className="flex flex-col gap-8 pb-12 w-full max-w-6xl relative h-full">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight mb-2">Provider Integrations</h1>
                <p className="text-foreground/60 font-sans max-w-2xl">
                    Configure your primary gateways in 3 simple steps. Bring your own API keys (BYOL) and start orchestrating messages across the Sandbox.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {providers.map(provider => (
                    <div
                        key={provider.id}
                        className={`bg-[#0A0A0A] border rounded-2xl p-6 shadow-sm flex flex-col justify-between transition-all ${provider.status === "Connected" ? 'border-primary/30' : 'border-tech/20 hover:border-tech/40 cursor-pointer'}`}
                        onClick={() => openConnectModal(provider)}
                    >
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-foreground/5 border border-white/5 flex items-center justify-center">
                                    <Server className={provider.status === "Connected" ? 'text-primary' : 'text-foreground/50'} size={24} />
                                </div>
                                {provider.status === "Connected" ? (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                        <CheckCircle2 size={12} /> Connected
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-foreground/10 text-foreground/50 border border-foreground/20">
                                        <XCircle size={12} /> Disconnected
                                    </span>
                                )}
                            </div>

                            <h3 className="text-xl font-display font-semibold mb-1">{provider.name}</h3>
                            <p className="text-sm font-semibold text-foreground/40 uppercase tracking-wider">{provider.channel} Gateway</p>
                        </div>

                        <div className="mt-8 pt-4 border-t border-tech/10">
                            {provider.status === "Connected" ? (
                                <div className="flex items-center gap-2 text-sm text-foreground/70 font-mono bg-foreground/5 px-3 py-2 rounded-lg">
                                    <Key size={14} className="text-primary" />
                                    {provider.keys}
                                </div>
                            ) : (
                                <button className="w-full text-sm font-medium text-foreground hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
                                    <LinkIcon size={14} /> Connect Provider
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                {/* Coming Soon Box */}
                <div className="bg-transparent border border-dashed border-tech/20 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[220px] opacity-50">
                    <Plus size={32} className="text-foreground/30 mb-3" />
                    <span className="text-sm font-medium text-foreground/50">Custom Webhook Gateway (Soon)</span>
                </div>
            </div>

            {/* Connection Slide-Over */}
            <AnimatePresence>
                {selectedProvider && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
                            onClick={() => !isConnecting && setSelectedProvider(null)}
                        />
                        <motion.div
                            initial={{ x: "100%", opacity: 0.5 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: "100%", opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 right-0 w-full max-w-md bg-background border-l border-tech/20 shadow-2xl z-50 flex flex-col"
                        >
                            <div className="px-6 py-5 border-b border-tech/20 flex items-center justify-between bg-foreground/[0.02]">
                                <div>
                                    <h2 className="text-lg font-display font-semibold flex items-center gap-2">
                                        <LinkIcon size={18} className="text-accent" />
                                        Connect {selectedProvider.name}
                                    </h2>
                                    <div className="text-xs font-semibold text-foreground/40 uppercase tracking-wider mt-1">{selectedProvider.channel} Gateway</div>
                                </div>
                                <button
                                    onClick={() => !isConnecting && setSelectedProvider(null)}
                                    className="p-2 hover:bg-foreground/5 rounded-lg transition-colors text-foreground/60 hover:text-foreground"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6">
                                <form id="provider-form" onSubmit={handleConnect} className="space-y-6">
                                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex gap-3 text-sm text-foreground/80">
                                        <ShieldCheck className="text-primary shrink-0" size={20} />
                                        <p>Your tokens are encrypted at rest using AES-256 and are never exposed back to the client.</p>
                                    </div>

                                    {(selectedProvider.name === "Twilio" || selectedProvider.name === "Meta WhatsApp") && (
                                        <div className="space-y-2">
                                            <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">Account SID / Phone Number ID</label>
                                            <input
                                                type="text"
                                                required
                                                value={accountId}
                                                onChange={(e) => setAccountId(e.target.value)}
                                                className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors"
                                                placeholder="e.g. ACXxxx... or 102938475"
                                            />
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold text-foreground/50 uppercase tracking-wider">
                                            {selectedProvider.name === "Meta WhatsApp" ? "Permanent Access Token" : "API/Auth Token"}
                                        </label>
                                        <textarea
                                            required
                                            value={apiKey}
                                            onChange={(e) => setApiKey(e.target.value)}
                                            rows={3}
                                            className="w-full bg-background/50 border border-tech/30 rounded-lg px-4 py-3 text-sm font-mono focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30 transition-colors resize-none"
                                            placeholder="Enter your private token..."
                                        />
                                    </div>
                                </form>
                            </div>

                            <div className="p-6 border-t border-tech/20 bg-foreground/[0.02]">
                                <button
                                    type="submit"
                                    form="provider-form"
                                    disabled={isConnecting || !apiKey}
                                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isConnecting ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        "Save Configuration"
                                    )}
                                </button>
                                <div className="text-center mt-3">
                                    <p className="text-xs text-foreground/40 font-mono">Changes apply immediately globally.</p>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
